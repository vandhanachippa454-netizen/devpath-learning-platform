// topicsSpringBootBasics_part1b.js — Spring Boot Basics: Sections 3–4
const mcq = (id, question, options, answer, explanation) => ({ type: "mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type: "coding", id, question, starterCode, sampleSolution });

// ─────────────────────────────────────────────
// SECTION 3 — Project Structure
// ─────────────────────────────────────────────

// 1. src/main/java
const TOPIC_SRC_MAIN_JAVA = {
  id: "src-main-java",
  title: "src/main/java",
  courseId: "spring-boot-basics",
  section: "sb-project-structure",
  prev: "first-project",
  next: "src-main-resources",

  introduction:
    "src/main/java is the root source folder for all Java code in a Spring Boot (Maven/Gradle) project. " +
    "Every .java file you write — main classes, controllers, services, repositories, models, and configuration — lives inside this directory. " +
    "Maven and Gradle both treat this path as the primary source root, so the compiler automatically picks up every file under it. " +
    "Inside src/main/java you create a base package that mirrors your organisation, for example com.example.demo, and then sub-packages for each layer of your application. " +
    "The main class annotated with @SpringBootApplication must sit at the root of this base package so that Spring's component scan covers all sub-packages automatically. " +
    "Keeping a clean, layered package structure from the start makes the codebase easier to navigate, test, and maintain as the project grows.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Corporate Office Building",
    body:
      "Think of src/main/java as the main office building of a corporation.\n\n" +
      "The ground floor (base package, e.g. com.example.demo) is the main reception — everyone passes through it.\n" +
      "Each department occupies a separate floor:\n" +
      "  • controller/ floor — the customer-facing reception desk (handles HTTP requests)\n" +
      "  • service/ floor    — the processing centre (business logic)\n" +
      "  • repository/ floor — the filing room (database access)\n" +
      "  • model/ floor      — the HR records department (data definitions)\n\n" +
      "Just as a visitor first enters the reception and is then directed to the right floor, every HTTP request enters the controller layer and is directed to the correct service and repository layers. " +
      "Having clearly labelled floors (packages) means any developer can immediately find what they are looking for."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Anatomy of src/main/java — Directory Tree",
      explanation:
        "A well-structured Spring Boot project follows a layered package layout. " +
        "The main application class lives at the root package level; every other class lives in a sub-package named after its responsibility.",
      code: `src/main/java/
└── com/
    └── example/
        └── demo/
            ├── DemoApplication.java          ← @SpringBootApplication — entry point
            │
            ├── controller/                   ← HTTP layer
            │   ├── UserController.java
            │   └── ProductController.java
            │
            ├── service/                      ← Business-logic layer
            │   ├── UserService.java
            │   └── UserServiceImpl.java
            │
            ├── repository/                   ← Data-access layer (Spring Data JPA)
            │   └── UserRepository.java
            │
            ├── model/                        ← JPA entities / domain objects
            │   └── User.java
            │
            ├── dto/                          ← Data-Transfer Objects
            │   ├── UserRequestDto.java
            │   └── UserResponseDto.java
            │
            └── config/                       ← Configuration beans
                └── SecurityConfig.java`
    },
    {
      step: 2,
      title: "The Main Application Class",
      explanation:
        "The class annotated with @SpringBootApplication is the entry point. " +
        "It must be placed at the root of your base package so that @ComponentScan automatically discovers all classes in sub-packages. " +
        "If you place it inside a sub-package, beans in sibling packages will be missed.",
      code: `// src/main/java/com/example/demo/DemoApplication.java
package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// Place this class at the ROOT of com.example.demo
// so @ComponentScan covers controller/, service/, repository/, etc.
@SpringBootApplication
public class DemoApplication {

    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
        System.out.println("Spring Boot application started successfully!");
    }
}

// ──────────────────────────────────────────────────
// WRONG — if DemoApplication is inside controller/:
// package com.example.demo.controller;
// → service/ and repository/ packages would NOT be scanned!
// ──────────────────────────────────────────────────`
    },
    {
      step: 3,
      title: "Example Controller, Service, and Repository Classes",
      explanation:
        "Each layer has a distinct responsibility and stereotype annotation. " +
        "Controllers handle HTTP, services contain business logic, and repositories abstract database access. " +
        "Spring's component scan picks up all three automatically because they all live under com.example.demo.*.",
      code: `// ── Controller ─────────────────────────────────────
// src/main/java/com/example/demo/controller/UserController.java
package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.service.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userService.findAll();
    }
}

// ── Service ─────────────────────────────────────────
// src/main/java/com/example/demo/service/UserService.java
package com.example.demo.service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> findAll() {
        return userRepository.findAll();
    }
}

// ── Repository ──────────────────────────────────────
// src/main/java/com/example/demo/repository/UserRepository.java
package com.example.demo.repository;

import com.example.demo.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // findAll(), findById(), save(), deleteById() all inherited for free
}`
    }
  ],

  keyTakeaways: [
    "src/main/java is the sole root for all Java source files in a Maven/Gradle project",
    "Place the @SpringBootApplication class at the root of your base package so all sub-packages are component-scanned",
    "Use sub-packages (controller, service, repository, model, dto, config) to separate layers cleanly",
    "Controller handles HTTP, Service holds business logic, Repository abstracts database access",
    "A clear package structure makes the codebase navigable as it grows to hundreds of classes"
  ],

  practiceQuestions: [
    mcq(
      "ps-srcmainjava-q1",
      "Where should the @SpringBootApplication main class be placed in the package hierarchy?",
      [
        "Inside the controller sub-package",
        "At the root of the base package so all sub-packages are component-scanned",
        "In any sub-package, because @ComponentScan always scans the entire classpath",
        "Inside a config sub-package"
      ],
      1,
      "The @SpringBootApplication class triggers @ComponentScan from its own package. Placing it at the root (e.g. com.example.demo) ensures controller/, service/, and repository/ are all discovered."
    ),
    coding(
      "ps-srcmainjava-q2",
      "Create the skeleton of a Spring Boot main class named LibraryApplication in package com.library. Print 'Library app started!' after startup.",
      `package com.library;

// TODO: import SpringApplication and SpringBootApplication

// TODO: add the correct annotation
public class LibraryApplication {

    public static void main(String[] args) {
        // TODO: run the application
        // TODO: print 'Library app started!'
    }
}`,
      `package com.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class LibraryApplication {

    public static void main(String[] args) {
        SpringApplication.run(LibraryApplication.class, args);
        System.out.println("Library app started!");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. src/main/resources
// ─────────────────────────────────────────────
const TOPIC_SRC_MAIN_RESOURCES = {
  id: "src-main-resources",
  title: "src/main/resources",
  courseId: "spring-boot-basics",
  section: "sb-project-structure",
  prev: "src-main-java",
  next: "pom-xml",

  introduction:
    "src/main/resources is the standard Maven/Gradle directory for all non-Java files that your application needs at runtime. " +
    "Spring Boot automatically puts this directory on the classpath, so any file placed here can be loaded with ClassLoader.getResourceAsStream() or Spring's ResourceLoader. " +
    "The most important file here is application.properties (or application.yml), which Spring Boot reads automatically at startup to configure the server, database, logging, and more. " +
    "You can also place SQL initialisation scripts, message bundles for internationalisation, Thymeleaf/FreeMarker HTML templates, static web assets (CSS, JS, images), and custom JSON/XML config files here. " +
    "Keeping configuration outside Java source files means you can change settings without recompiling the application.",

  realWorldAnalogy: {
    title: "Real-World Analogy: The Supplies Room of an Office",
    body:
      "If src/main/java is the main office building where employees work, src/main/resources is the supplies room.\n\n" +
      "The supplies room holds everything the employees need to do their jobs but that is not 'work' itself:\n" +
      "  • Instruction manuals (application.properties) — how the office runs\n" +
      "  • Form templates (HTML templates) — standard documents sent to clients\n" +
      "  • Marketing brochures (static web assets) — public-facing materials\n" +
      "  • Address books (message bundles / i18n) — contact information per region\n" +
      "  • Setup checklists (data.sql / schema.sql) — what to do when the office first opens\n\n" +
      "Employees (Java code) fetch what they need from the supplies room at runtime without the room itself being compiled or shipped as source code."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Directory Tree of src/main/resources",
      explanation:
        "The resources folder has a conventional sub-directory layout. " +
        "Spring Boot and Spring MVC look for specific sub-directories (static/, templates/) automatically, so their contents are served or rendered without any extra configuration.",
      code: `src/main/resources/
├── application.properties          ← primary config (auto-loaded by Spring Boot)
├── application-dev.properties      ← dev-profile overrides
├── application-prod.properties     ← prod-profile overrides
│
├── static/                         ← served at http://host/filename directly
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── images/
│       └── logo.png
│
├── templates/                      ← Thymeleaf / FreeMarker HTML templates
│   ├── index.html
│   └── user/
│       └── profile.html
│
├── messages.properties             ← i18n default messages
├── messages_fr.properties          ← i18n French messages
│
└── db/
    ├── schema.sql                  ← DDL run at startup (create tables)
    └── data.sql                    ← DML run at startup (seed data)`
    },
    {
      step: 2,
      title: "application.properties — The Core Config File",
      explanation:
        "Spring Boot reads application.properties from the classpath root (i.e. from src/main/resources) automatically at startup. " +
        "No code is required to load it. The file configures every aspect of the application through simple key=value pairs.",
      code: `# src/main/resources/application.properties

# ── Server ───────────────────────────────────────
server.port=8080
server.servlet.context-path=/api

# ── Application identity ─────────────────────────
spring.application.name=my-app

# ── Database ─────────────────────────────────────
spring.datasource.url=jdbc:mysql://localhost:3306/mydb
spring.datasource.username=root
spring.datasource.password=secret

# ── JPA ──────────────────────────────────────────
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# ── Logging ──────────────────────────────────────
logging.level.root=INFO
logging.level.com.example=DEBUG`
    },
    {
      step: 3,
      title: "Loading Custom Resource Files from Java Code",
      explanation:
        "Any file you place in src/main/resources is accessible at runtime via the classpath. " +
        "Spring provides ResourceLoader and ClassPathResource for clean programmatic access, and @Value for injecting simple values.",
      code: `// ── Inject a property directly ──────────────────────
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class AppInfoService {

    // Spring reads 'spring.application.name' from application.properties
    @Value("\${spring.application.name}")
    private String appName;

    public String getAppName() {
        return appName;   // returns "my-app"
    }
}

// ── Load a custom JSON file from resources/ ──────────
import org.springframework.core.io.ClassPathResource;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

@Service
public class ConfigLoaderService {

    public String loadConfig() throws Exception {
        // loads src/main/resources/config/settings.json
        ClassPathResource resource = new ClassPathResource("config/settings.json");
        try (InputStream is = resource.getInputStream()) {
            return new String(is.readAllBytes(), StandardCharsets.UTF_8);
        }
    }
}

// ── SQL init scripts (no extra code needed) ──────────
// Place schema.sql and data.sql in src/main/resources/
// Spring Boot runs them automatically when:
//   spring.jpa.hibernate.ddl-auto=none  (or 'validate')
// and
//   spring.sql.init.mode=always`
    }
  ],

  keyTakeaways: [
    "src/main/resources is on the classpath — every file here is accessible at runtime without file-system path juggling",
    "Spring Boot auto-reads application.properties from this directory at startup with no extra configuration",
    "static/ serves web assets (CSS, JS, images) directly at the root URL with no controller needed",
    "templates/ holds Thymeleaf/FreeMarker HTML files rendered by view controllers",
    "schema.sql and data.sql in this directory are executed automatically at startup for database initialisation"
  ],

  practiceQuestions: [
    mcq(
      "ps-resources-q1",
      "Which sub-directory inside src/main/resources is Spring Boot's default location for serving static files (CSS, JS, images) directly via HTTP?",
      [
        "public/",
        "assets/",
        "static/",
        "web/"
      ],
      2,
      "Spring Boot's ResourceHttpRequestHandler automatically serves files from src/main/resources/static/ at the context root URL with no extra controller configuration."
    ),
    coding(
      "ps-resources-q2",
      "Write a Spring Boot service that injects the 'server.port' value from application.properties using @Value and exposes it via a getPort() method.",
      `package com.example.demo.service;

import org.springframework.stereotype.Service;

@Service
public class ServerInfoService {

    // TODO: inject server.port from application.properties

    public int getPort() {
        // TODO: return the injected port value
        return 0;
    }
}`,
      `package com.example.demo.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class ServerInfoService {

    @Value("\${server.port}")
    private int serverPort;

    public int getPort() {
        return serverPort;
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. pom.xml
// ─────────────────────────────────────────────
const TOPIC_POM_XML = {
  id: "pom-xml",
  title: "pom.xml",
  courseId: "spring-boot-basics",
  section: "sb-project-structure",
  prev: "src-main-resources",
  next: "app-properties",

  introduction:
    "pom.xml (Project Object Model) is the Maven build descriptor that sits at the root of every Spring Boot Maven project. " +
    "It defines the project's identity (groupId, artifactId, version), its parent POM, all library dependencies, build plugins, and packaging type. " +
    "The single most important entry in any Spring Boot pom.xml is the parent declaration pointing to spring-boot-starter-parent, which provides curated dependency versions, default plugin configurations, and resource-filtering rules so you never have to manually manage version conflicts. " +
    "Maven reads pom.xml when you run mvn spring-boot:run, mvn package, or mvn test, resolving all declared dependencies from the Maven Central repository and placing them on the classpath. " +
    "Understanding pom.xml is essential because adding a new capability (web, database, security, messaging) means adding the right starter dependency here.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Supermarket Shopping List with a House Brand",
    body:
      "Imagine you are catering a large event. Rather than choosing every individual ingredient yourself, you subscribe to a premium 'house catering plan' (spring-boot-starter-parent) that already specifies which brands and quantities work best together — no clashes, no duplicates.\n\n" +
      "Your pom.xml is the shopping list you hand to the supermarket (Maven Central):\n" +
      "  • <parent> block  = the house catering plan subscription (provides approved versions)\n" +
      "  • <dependencies>  = specific items you want (web, database, security starters)\n" +
      "  • <build><plugins> = the kitchen equipment you need (spring-boot-maven-plugin to package everything)\n\n" +
      "Maven goes to the supermarket, retrieves exactly those items in exactly the right versions, and puts them in your project's pantry (local .m2 repository) ready for cooking (compilation and runtime)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "The Parent POM — Inheriting Managed Versions",
      explanation:
        "The <parent> block is what makes Spring Boot's dependency management work. " +
        "spring-boot-starter-parent (itself inheriting from spring-boot-dependencies) defines hundreds of dependency versions so you never need to specify a version tag on most Spring Boot starters.",
      code: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
                             https://maven.apache.org/xsd/maven-4.0.0.xsd">

    <modelVersion>4.0.0</modelVersion>

    <!-- ── Parent: inherits curated dependency versions ── -->
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.5</version>          <!-- only version you manage -->
        <relativePath/>                   <!-- always use Central, not local -->
    </parent>

    <!-- ── Project identity ────────────────────────────── -->
    <groupId>com.example</groupId>
    <artifactId>demo</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <packaging>jar</packaging>            <!-- default; produces executable JAR -->

    <name>demo</name>
    <description>Demo project for Spring Boot</description>

    <!-- ── Java version (inherited by maven-compiler-plugin) ── -->
    <properties>
        <java.version>17</java.version>
    </properties>

</project>`
    },
    {
      step: 2,
      title: "The Dependencies Section — Adding Starters",
      explanation:
        "Each <dependency> pulls in a starter or library. Notice that Spring Boot starters have no <version> tag — the parent POM provides the correct version automatically. " +
        "Test-scoped dependencies are excluded from the final packaged JAR.",
      code: `    <!-- Inside <project>...</project> -->

    <dependencies>

        <!-- ── Web (REST APIs, embedded Tomcat) ──────────── -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
            <!-- No <version> needed — parent manages it -->
        </dependency>

        <!-- ── JPA + Hibernate (database ORM) ───────────── -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>

        <!-- ── MySQL JDBC driver ─────────────────────────── -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>         <!-- only needed at runtime, not compile -->
        </dependency>

        <!-- ── Validation (Bean Validation / Hibernate Validator) ── -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>

        <!-- ── Lombok (boilerplate reduction) ────────────── -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>      <!-- not transitive to dependents -->
        </dependency>

        <!-- ── Testing (JUnit 5 + Mockito + MockMvc) ──────── -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>            <!-- excluded from final JAR -->
        </dependency>

    </dependencies>`
    },
    {
      step: 3,
      title: "The Build Section — Packaging with the Spring Boot Plugin",
      explanation:
        "The spring-boot-maven-plugin is the build plugin that repackages the plain Maven JAR into an executable fat JAR (uber JAR) containing all dependencies. " +
        "Running mvn package produces a single runnable JAR you can deploy anywhere Java is installed.",
      code: `    <!-- Inside <project>...</project> -->

    <build>
        <plugins>

            <!-- ── Core Spring Boot plugin ──────────────────── -->
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <!-- Repackages the JAR into a fat/uber JAR at mvn package -->
                <!-- Enables: mvn spring-boot:run  (run without packaging) -->
                <configuration>
                    <!-- Exclude Lombok from the final JAR (annotation processor only) -->
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>

        </plugins>
    </build>

</project>

<!-- ── Common Maven commands ─────────────────────────
  mvn spring-boot:run          → start the app without packaging
  mvn package                  → compile + test + create fat JAR
  mvn package -DskipTests      → skip tests, just package
  mvn dependency:tree          → print full dependency graph
  mvn clean install            → clean, rebuild, and install to .m2
──────────────────────────────────────────────────── -->`
    }
  ],

  keyTakeaways: [
    "pom.xml is the Maven build descriptor at the project root — it defines identity, dependencies, and build plugins",
    "Inheriting from spring-boot-starter-parent gives you curated, conflict-free dependency versions for all Spring Boot starters",
    "Most Spring Boot starter <dependency> entries need no <version> tag because the parent manages versions",
    "spring-boot-maven-plugin repackages the JAR into an executable fat JAR containing all dependencies",
    "Use <scope>runtime</scope> for JDBC drivers and <scope>test</scope> for test libraries to keep the compile classpath clean"
  ],

  practiceQuestions: [
    mcq(
      "ps-pom-q1",
      "Why do most Spring Boot starter dependencies in pom.xml not require a <version> tag?",
      [
        "Maven automatically picks the latest version from Central",
        "Spring Boot starters are always version 1.0.0 by convention",
        "The spring-boot-starter-parent POM manages and aligns all dependency versions",
        "The <packaging>jar</packaging> tag implies the latest stable version"
      ],
      2,
      "spring-boot-starter-parent inherits from spring-boot-dependencies, which declares a <dependencyManagement> block with curated, tested versions for hundreds of libraries. Child POMs inherit these managed versions automatically."
    ),
    coding(
      "ps-pom-q2",
      "Write the minimal pom.xml <dependencies> block that adds spring-boot-starter-web and spring-boot-starter-data-jpa, plus the H2 in-memory database with runtime scope for local testing.",
      `<!-- Add your <dependencies> block here -->`,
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
    )
  ]
};

// ─────────────────────────────────────────────
// 4. application.properties
// ─────────────────────────────────────────────
const TOPIC_APP_PROPERTIES = {
  id: "app-properties",
  title: "application.properties",
  courseId: "spring-boot-basics",
  section: "sb-project-structure",
  prev: "pom-xml",
  next: "starter-deps",

  introduction:
    "application.properties is the primary configuration file in a Spring Boot project, placed in src/main/resources and read automatically at startup with no extra code. " +
    "It uses a flat key=value format to configure virtually every aspect of the application: the embedded server port, datasource connection details, JPA/Hibernate behaviour, logging levels, Spring Security settings, actuator endpoints, custom application variables, and much more. " +
    "Spring Boot's auto-configuration system reads these properties and wires the appropriate beans — for example, finding spring.datasource.url triggers automatic DataSource and EntityManagerFactory creation. " +
    "You can override any property at deploy time via environment variables or JVM system properties, making the same packaged JAR usable across development, staging, and production environments without recompilation.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Customisable Settings Panel of a Smartphone",
    body:
      "Think of your Spring Boot application as a brand-new smartphone. Out of the box it works perfectly with sensible defaults — Wi-Fi on, screen brightness auto, notifications enabled. " +
      "application.properties is the Settings app on that phone.\n\n" +
      "  • server.port=9090            → change the default phone number (port) the phone listens on\n" +
      "  • spring.datasource.url=...   → which SIM card (database) to use\n" +
      "  • logging.level.root=DEBUG    → turn on verbose diagnostic mode\n" +
      "  • spring.profiles.active=prod → switch to the 'work profile' with stricter settings\n\n" +
      "You do not rebuild the phone to change its settings — you just open Settings and tweak values. Similarly, you do not recompile the Spring Boot application to change a port or database URL — you update application.properties and restart."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Server and Application Identity Properties",
      explanation:
        "The most commonly changed properties control what port the embedded Tomcat listens on, the context path prepended to all URLs, and the application name used in logs and monitoring tools.",
      code: `# src/main/resources/application.properties

# ── Embedded server ────────────────────────────────────
server.port=8080
# All endpoints will be at http://localhost:8080/api/...
server.servlet.context-path=/api
# Max time a request can wait when all threads are busy
server.tomcat.connection-timeout=20s

# ── Application identity (shows in logs / Actuator) ───
spring.application.name=inventory-service

# ── Logging ────────────────────────────────────────────
# Root level: TRACE | DEBUG | INFO | WARN | ERROR
logging.level.root=INFO
# Fine-grained: only DEBUG for your own code
logging.level.com.example.inventory=DEBUG
# Write logs to a file as well as console
logging.file.name=logs/inventory.log

# ── Enable Spring Boot debug report at startup ─────────
# debug=true`
    },
    {
      step: 2,
      title: "DataSource and JPA Properties",
      explanation:
        "When spring-boot-starter-data-jpa is on the classpath, Spring Boot expects datasource connection details in application.properties. " +
        "JPA properties control schema management and SQL diagnostics. " +
        "Note: property placeholders (e.g. \${DB_URL}) resolve environment variables at runtime, keeping secrets out of the file.",
      code: `# ── DataSource (MySQL example) ────────────────────────
spring.datasource.url=jdbc:mysql://localhost:3306/inventorydb?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=secret
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# ── Connection pool (HikariCP is the default) ──────────
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.connection-timeout=30000

# ── JPA / Hibernate ────────────────────────────────────
# none   → do nothing to the schema
# validate → verify schema matches entities (prod safe)
# update → add missing columns/tables (dev convenience)
# create → drop and recreate on every start (dev/test only)
spring.jpa.hibernate.ddl-auto=update

# Print generated SQL to the console (dev only)
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Specify the dialect explicitly if auto-detection fails
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect

# ── H2 in-memory database (for local / test use) ───────
# spring.datasource.url=jdbc:h2:mem:testdb
# spring.datasource.driver-class-name=org.h2.Driver
# spring.h2.console.enabled=true
# spring.h2.console.path=/h2-console`
    },
    {
      step: 3,
      title: "Custom Application Properties and Profile-Specific Files",
      explanation:
        "You can define your own application-specific properties and inject them with @Value or @ConfigurationProperties. " +
        "Profile-specific files (application-dev.properties, application-prod.properties) let the same application behave differently per environment without changing code.",
      code: `# ── Custom application properties ─────────────────────
app.name=Inventory Service
app.version=1.0.0
app.max-items-per-page=50
app.email.from=noreply@inventory.com

# Inject in Java:
# @Value("\${app.max-items-per-page}")
# private int maxItems;

# ── Activate a profile ─────────────────────────────────
# Set in application.properties OR as an env var / JVM arg:
# spring.profiles.active=dev
# java -jar app.jar --spring.profiles.active=prod

# ─────────────────────────────────────────────────────────
# application-dev.properties  (only active when profile=dev)
# ─────────────────────────────────────────────────────────
# server.port=8081
# spring.datasource.url=jdbc:h2:mem:devdb
# spring.jpa.hibernate.ddl-auto=create-drop
# logging.level.root=DEBUG

# ─────────────────────────────────────────────────────────
# application-prod.properties (only active when profile=prod)
# ─────────────────────────────────────────────────────────
# server.port=80
# spring.datasource.url=\${DB_URL}        ← from env variable
# spring.datasource.username=\${DB_USER}
# spring.datasource.password=\${DB_PASS}
# spring.jpa.hibernate.ddl-auto=validate
# logging.level.root=WARN`
    }
  ],

  keyTakeaways: [
    "application.properties in src/main/resources is auto-read by Spring Boot at startup — no code required to load it",
    "server.port, spring.datasource.*, and spring.jpa.* are the most commonly configured properties",
    "spring.jpa.hibernate.ddl-auto=update is handy during development; always use validate or none in production",
    "Profile-specific files (application-dev.properties) override the base file when the matching profile is active",
    "Use \\${ENV_VAR} placeholders to inject environment variables so secrets never live in source control"
  ],

  practiceQuestions: [
    mcq(
      "ps-appprops-q1",
      "Which property controls the port that the embedded Tomcat server listens on?",
      [
        "spring.server.port",
        "tomcat.port",
        "server.port",
        "spring.port"
      ],
      2,
      "server.port is the standard Spring Boot property for the embedded web server port. The default value is 8080 when the property is not set."
    ),
    coding(
      "ps-appprops-q2",
      "Write an application.properties file that: sets port to 9090, names the app 'order-service', connects to a MySQL database at localhost:3306/orders with user 'admin' and password 'pass123', enables SQL logging, and sets ddl-auto to update.",
      `# src/main/resources/application.properties
# TODO: server port 9090
# TODO: application name
# TODO: datasource url, username, password, driver
# TODO: jpa show-sql and ddl-auto`,
      `# src/main/resources/application.properties

server.port=9090
spring.application.name=order-service

spring.datasource.url=jdbc:mysql://localhost:3306/orders
spring.datasource.username=admin
spring.datasource.password=pass123
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.show-sql=true
spring.jpa.hibernate.ddl-auto=update`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 4 — Dependency Management
// ─────────────────────────────────────────────

// 5. Starter Dependencies
const TOPIC_STARTER_DEPS = {
  id: "starter-deps",
  title: "Starter Dependencies",
  courseId: "spring-boot-basics",
  section: "sb-dependency-mgmt",
  prev: "app-properties",
  next: "maven-deps",

  introduction:
    "Spring Boot Starter dependencies are curated convenience packages that bundle together all the individual libraries you need for a particular feature. " +
    "Instead of researching which five or ten separate libraries implement a web layer, and then figuring out which versions are compatible with each other, you declare a single starter — spring-boot-starter-web — and get Spring MVC, embedded Tomcat, Jackson, and validation all at once, in tested, compatible versions. " +
    "Every official starter follows the naming convention spring-boot-starter-<feature>. " +
    "The parent POM (spring-boot-starter-parent) manages all starter versions, so you never write a <version> tag for them. " +
    "Starters work hand-in-hand with auto-configuration: when a starter's classes appear on the classpath, Spring Boot's auto-configuration activates the relevant beans automatically.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Starter Kits at a Hobby Shop",
    body:
      "Imagine walking into a hobby shop wanting to start oil painting. You have two options:\n\n" +
      "Option A — Buy everything separately: research which brands of canvas, brushes, oils, medium, palette, and easel are compatible, buy each from different shelves, hope they work together.\n\n" +
      "Option B — Buy the 'Oil Painting Starter Kit': one box containing everything a beginner needs, all chosen to work together, from one trusted brand.\n\n" +
      "Spring Boot starters are Option B. Instead of hunting for compatible versions of spring-webmvc, jackson-databind, tomcat-embed-core, and hibernate-validator separately, you declare spring-boot-starter-web and get the entire painting kit in a single, tested package. " +
      "Need photography now? Grab the spring-boot-starter-data-jpa kit. " +
      "Need security? The spring-boot-starter-security kit. Every kit is guaranteed to work with every other kit."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Most Common Spring Boot Starters",
      explanation:
        "Each starter has a clear, single-purpose name. Knowing which starter to add is the first skill in Spring Boot dependency management.",
      code: `<!-- ── WEB — REST APIs and MVC web apps ──────────────── -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
    <!-- Includes: Spring MVC, embedded Tomcat, Jackson JSON, Hibernate Validator -->
</dependency>

<!-- ── DATA JPA — ORM with Hibernate ───────────────── -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
    <!-- Includes: Spring Data JPA, Hibernate, Spring ORM, JDBC -->
</dependency>

<!-- ── SECURITY — authentication & authorisation ────── -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
    <!-- Includes: Spring Security core, web, config -->
</dependency>

<!-- ── VALIDATION — Bean Validation (JSR-380) ────────── -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
    <!-- Includes: Hibernate Validator, Jakarta Validation API -->
</dependency>

<!-- ── ACTUATOR — health, metrics, info endpoints ────── -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>

<!-- ── THYMELEAF — server-side HTML templating ──────── -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-thymeleaf</artifactId>
</dependency>

<!-- ── TEST — JUnit 5, Mockito, MockMvc, AssertJ ──────── -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>
</dependency>`
    },
    {
      step: 2,
      title: "What a Starter Actually Contains — spring-boot-starter-web",
      explanation:
        "A starter is itself just a pom with zero source code. Its pom.xml pulls in a list of real libraries. " +
        "Understanding this demystifies what you are getting and helps you diagnose classpath issues.",
      code: `<!-- spring-boot-starter-web internally declares these real dependencies: -->

<!-- Spring MVC — DispatcherServlet, @Controller, @RequestMapping -->
spring-webmvc

<!-- Embedded Tomcat — the servlet container (no WAR deployment needed) -->
tomcat-embed-core
tomcat-embed-el
tomcat-embed-websocket

<!-- Jackson — JSON serialisation/deserialisation -->
jackson-databind
jackson-core
jackson-annotations
jackson-datatype-jsr310    ← Java 8 date/time support

<!-- Hibernate Validator — @Valid, @NotNull, @Size, etc. -->
hibernate-validator
jakarta.validation-api

<!-- spring-boot-starter — the base starter (logging, auto-config core) -->
spring-boot
spring-boot-autoconfigure
spring-boot-starter-logging   ← SLF4J + Logback

// ─────────────────────────────────────────────────────
// See all transitive dependencies in your own project:
// mvn dependency:tree -Dincludes=org.springframework.boot
// ─────────────────────────────────────────────────────`
    },
    {
      step: 3,
      title: "Starters Trigger Auto-Configuration",
      explanation:
        "When a starter's key class appears on the classpath, Spring Boot's auto-configuration engine activates the corresponding @Configuration class automatically. " +
        "You can verify which configurations fired by enabling the conditions report.",
      code: `// ── What happens when you add spring-boot-starter-web ──
//
// Spring Boot detects DispatcherServlet.class on the classpath
// → DispatcherServletAutoConfiguration activates
//   → registers DispatcherServlet bean
//   → registers embedded Tomcat (TomcatServletWebServerFactory)
//
// Spring Boot detects ObjectMapper.class (Jackson) on the classpath
// → JacksonAutoConfiguration activates
//   → configures default ObjectMapper bean
//
// ── Enable the conditions evaluation report ─────────
# application.properties
debug=true
# → Spring Boot prints which auto-configs MATCHED and which were skipped

// ── Disable a specific auto-config you don't want ───
@SpringBootApplication(exclude = {
    SecurityAutoConfiguration.class   // opt out of default security
})
public class MyApplication {
    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}

// ── Switching from Tomcat to Jetty ───────────────────
// Exclude Tomcat from the web starter, then add Jetty:
// In pom.xml:
// <dependency>
//     <groupId>org.springframework.boot</groupId>
//     <artifactId>spring-boot-starter-web</artifactId>
//     <exclusions>
//         <exclusion>
//             <groupId>org.springframework.boot</groupId>
//             <artifactId>spring-boot-starter-tomcat</artifactId>
//         </exclusion>
//     </exclusions>
// </dependency>
// <dependency>
//     <groupId>org.springframework.boot</groupId>
//     <artifactId>spring-boot-starter-jetty</artifactId>
// </dependency>`
    }
  ],

  keyTakeaways: [
    "Starters are curated dependency bundles — adding one starter pulls in all required libraries at compatible versions",
    "All official starters follow the naming pattern spring-boot-starter-<feature>",
    "No <version> tag is needed for Spring Boot starters because spring-boot-starter-parent manages all versions",
    "Starters work with auto-configuration: the presence of a starter's classes on the classpath activates the right beans automatically",
    "Use mvn dependency:tree to inspect exactly which transitive libraries a starter brings in"
  ],

  practiceQuestions: [
    mcq(
      "dm-starters-q1",
      "Which Spring Boot starter provides Spring MVC, embedded Tomcat, and Jackson JSON support together?",
      [
        "spring-boot-starter-tomcat",
        "spring-boot-starter-mvc",
        "spring-boot-starter-web",
        "spring-boot-starter-rest"
      ],
      2,
      "spring-boot-starter-web is the standard web starter. It transitively pulls in Spring MVC, the embedded Tomcat server, Jackson for JSON, and Hibernate Validator, giving you everything needed to build REST APIs."
    ),
    coding(
      "dm-starters-q2",
      "Write the pom.xml <dependencies> block for an application that needs: REST APIs (web), JPA with MySQL, input validation, and testing support. Include the MySQL connector at runtime scope.",
      `<!-- TODO: add dependencies -->`,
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
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>

    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
    </dependency>

</dependencies>`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. Maven Dependencies
// ─────────────────────────────────────────────
const TOPIC_MAVEN_DEPS = {
  id: "maven-deps",
  title: "Maven Dependencies",
  courseId: "spring-boot-basics",
  section: "sb-dependency-mgmt",
  prev: "starter-deps",
  next: "spring-initializr",

  introduction:
    "Maven is the most widely used build tool for Java projects and the default choice when creating Spring Boot applications via Spring Initializr. " +
    "At the heart of Maven's dependency system is the concept of coordinates: every library is identified by a groupId, artifactId, and version. " +
    "When you declare a dependency in pom.xml, Maven resolves it from the Maven Central repository, downloads it into your local .m2 cache, and places it on the compile or runtime classpath as needed. " +
    "Maven also handles transitive dependencies — if library A depends on library B, Maven downloads B automatically. " +
    "Understanding dependency scopes (compile, runtime, test, provided) is key to keeping your classpath clean and your packaged JAR lean. " +
    "Spring Boot's spring-boot-starter-parent provides a <dependencyManagement> block that pre-aligns versions of hundreds of libraries so you can declare them without a version tag.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Library Catalogue with an Automated Delivery System",
    body:
      "Imagine a university library with millions of books. You do not keep every book on your desk — you check them out when you need them.\n\n" +
      "Maven Central is the university library catalogue. " +
      "Your pom.xml is a reading list you submit to the automated delivery system. " +
      "Maven is the delivery courier:\n\n" +
      "  1. You request a book by its unique call number (groupId:artifactId:version).\n" +
      "  2. The courier fetches it from the library (Maven Central) if it is not already in your room (.m2 cache).\n" +
      "  3. Some books reference other books (transitive dependencies) — the courier fetches those too.\n" +
      "  4. Some books are only needed for studying (test scope) and are never packed in your assignment submission (final JAR).\n" +
      "  5. Once in your room (.m2 cache) the book is available instantly for future projects — no second download needed."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Maven Coordinates and Dependency Scopes",
      explanation:
        "Every Maven dependency is identified by three coordinates: groupId (organisation), artifactId (library name), and version. " +
        "The scope controls when the dependency is available and whether it is included in the packaged JAR.",
      code: `<dependencies>

    <!-- ── COMPILE scope (default) ──────────────────────
         Available at compile time AND at runtime.
         Included in the final packaged JAR.
         Use for: core application libraries.              -->
    <dependency>
        <groupId>org.springframework.boot</groupId>   <!-- organisation -->
        <artifactId>spring-boot-starter-web</artifactId> <!-- library  -->
        <!-- no version — parent manages it              -->
    </dependency>

    <!-- ── RUNTIME scope ────────────────────────────────
         NOT available at compile time (no compile errors if missing).
         Available at runtime — included in the JAR.
         Use for: JDBC drivers, logging implementations.  -->
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope>
    </dependency>

    <!-- ── TEST scope ───────────────────────────────────
         Only available during test compilation and execution.
         NOT included in the final packaged JAR.
         Use for: JUnit, Mockito, test utilities.         -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
    </dependency>

    <!-- ── PROVIDED scope ───────────────────────────────
         Available at compile time but NOT packaged.
         The runtime container provides it (e.g. Tomcat on a server).
         Rarely used in Spring Boot (embedded server) projects.    -->
    <dependency>
        <groupId>jakarta.servlet</groupId>
        <artifactId>jakarta.servlet-api</artifactId>
        <scope>provided</scope>
    </dependency>

</dependencies>`
    },
    {
      step: 2,
      title: "Dependency Management and Version Overrides",
      explanation:
        "spring-boot-starter-parent provides a <dependencyManagement> section that pre-declares versions for hundreds of libraries. " +
        "You can override a managed version when you need a specific version different from what Spring Boot ships.",
      code: `<!-- ── Standard: no version needed (parent manages it) ──── -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>

<!-- ── Override a managed version ───────────────────────
     Scenario: Spring Boot 3.2 ships Flyway 9.x, but your
     team needs Flyway 10.x.  Override in <properties>:   -->
<properties>
    <java.version>17</java.version>
    <flyway.version>10.6.0</flyway.version>    <!-- override -->
</properties>

<!-- ── Adding a library NOT managed by Spring Boot ──────
     Must supply version explicitly.                       -->
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.12.5</version>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-impl</artifactId>
    <version>0.12.5</version>
    <scope>runtime</scope>
</dependency>

<!-- ── Excluding a transitive dependency ────────────────
     Scenario: spring-boot-starter-web brings in Tomcat,
     but you want Undertow instead.                        -->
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
      title: "Useful Maven Commands for Dependency Management",
      explanation:
        "Maven provides command-line tools that help you understand exactly what is on the classpath, detect version conflicts, and find unused or missing dependencies.",
      code: `# ── View the full dependency tree ─────────────────────
mvn dependency:tree

# Output excerpt:
# [INFO] com.example:demo:jar:0.0.1-SNAPSHOT
# [INFO] +- org.springframework.boot:spring-boot-starter-web:jar:3.2.5
# [INFO] |  +- org.springframework.boot:spring-boot-starter:jar:3.2.5
# [INFO] |  |  +- org.springframework.boot:spring-boot:jar:3.2.5
# [INFO] |  |  \\- org.springframework.boot:spring-boot-autoconfigure:jar:3.2.5
# [INFO] |  +- com.fasterxml.jackson.core:jackson-databind:jar:2.16.2
# ...

# ── Filter the tree for a specific library ─────────────
mvn dependency:tree -Dincludes=com.fasterxml.jackson.core

# ── Detect version conflicts (nearest-wins strategy) ────
mvn dependency:tree -Dverbose

# ── Download all sources and Javadocs for IDE support ───
mvn dependency:sources
mvn dependency:resolve -Dclassifier=javadoc

# ── Purge cached dependencies and re-download ───────────
mvn dependency:purge-local-repository

# ── Check for newer library versions ────────────────────
mvn versions:display-dependency-updates

# ── Analyse unused declared / used undeclared deps ───────
mvn dependency:analyze`
    }
  ],

  keyTakeaways: [
    "Every Maven dependency is identified by groupId, artifactId, and version coordinates",
    "Compile scope (default) is on the classpath at compile and runtime; test scope is excluded from the final JAR",
    "Use runtime scope for JDBC drivers so the compile classpath stays free of vendor-specific classes",
    "spring-boot-starter-parent's dependencyManagement block provides tested versions — override in <properties> only when you need a different version",
    "mvn dependency:tree is the go-to command to understand transitive dependencies and diagnose version conflicts"
  ],

  practiceQuestions: [
    mcq(
      "dm-maven-q1",
      "You need to add the MySQL JDBC driver to your Spring Boot project. Which scope should it use and why?",
      [
        "compile — because it is needed to write SQL in Java code",
        "test — because MySQL is only used in integration tests",
        "runtime — because the driver is loaded by JDBC at runtime, not referenced directly in source code",
        "provided — because the application server supplies the driver"
      ],
      2,
      "JDBC drivers implement the java.sql.Driver interface, which is referenced only through JDBC's DriverManager at runtime. Your source code depends on java.sql.* (compile scope), not on the vendor driver class directly, so the driver only needs to be present at runtime."
    ),
    coding(
      "dm-maven-q2",
      "Write a Maven <dependencies> block that adds the JJWT library (io.jsonwebtoken, not managed by Spring Boot). Use jjwt-api at compile scope (version 0.12.5) and jjwt-impl at runtime scope (version 0.12.5). Also add spring-boot-starter-test at test scope.",
      `<dependencies>
    <!-- TODO: jjwt-api compile scope -->
    <!-- TODO: jjwt-impl runtime scope -->
    <!-- TODO: spring-boot-starter-test test scope -->
</dependencies>`,
      `<dependencies>

    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-api</artifactId>
        <version>0.12.5</version>
    </dependency>

    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-impl</artifactId>
        <version>0.12.5</version>
        <scope>runtime</scope>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
    </dependency>

</dependencies>`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. Spring Initializr
// ─────────────────────────────────────────────
const TOPIC_SPRING_INITIALIZR = {
  id: "spring-initializr",
  title: "Spring Initializr",
  courseId: "spring-boot-basics",
  section: "sb-dependency-mgmt",
  prev: "maven-deps",
  next: "springbootapplication",

  introduction:
    "Spring Initializr (start.spring.io) is the official web-based project generator for Spring Boot. " +
    "It lets you choose your build tool (Maven or Gradle), language (Java, Kotlin, Groovy), Spring Boot version, project metadata (groupId, artifactId, Java version), and any combination of starter dependencies through a graphical interface or REST API. " +
    "Within seconds it generates a ready-to-import, correctly structured ZIP containing pom.xml, the main application class, application.properties, .gitignore, and an empty test class — everything you need to start coding immediately. " +
    "Spring Initializr is also integrated directly into IntelliJ IDEA, Spring Tool Suite (STS/Eclipse), and VS Code, so you can create a new project without leaving your IDE. " +
    "Using Initializr ensures you always start with the correct parent POM, the latest stable Spring Boot version, and a build configuration that follows Spring Boot conventions.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Custom House Blueprint Generator",
    body:
      "Imagine you want to build a new house. Instead of drawing blueprints from scratch, you visit an architect's configurator website.\n\n" +
      "You select:\n" +
      "  • Foundation type (Maven or Gradle)\n" +
      "  • Building style / language (Java, Kotlin, Groovy)\n" +
      "  • Framework edition (Spring Boot version)\n" +
      "  • Rooms to include (starter dependencies: web, database, security)\n\n" +
      "The configurator instantly generates a complete set of architectural blueprints (pom.xml, directory structure, main class) that a builder (your IDE) can import and start constructing immediately. " +
      "Without the configurator, you would spend hours ensuring all structural components (dependency versions, directory layouts, build plugins) are compatible before writing a single line of real code. " +
      "Spring Initializr eliminates that setup time entirely."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Using the Spring Initializr Web UI",
      explanation:
        "Visit https://start.spring.io, configure your project, select dependencies, and click Generate. " +
        "The downloaded ZIP contains a production-ready project skeleton.",
      code: `// ── Steps on https://start.spring.io ─────────────────
//
// 1. Project    → Maven (or Gradle - Groovy / Kotlin)
// 2. Language   → Java
// 3. Spring Boot→ 3.2.5  (choose latest stable)
//
// 4. Project Metadata:
//    Group    → com.example
//    Artifact → user-service
//    Name     → user-service
//    Package  → com.example.userservice
//    Java     → 17
//
// 5. Packaging  → Jar (default; War for WAR deployment)
//
// 6. Dependencies (click "Add Dependencies"):
//    ✓ Spring Web              → REST APIs
//    ✓ Spring Data JPA         → ORM
//    ✓ MySQL Driver            → JDBC connector
//    ✓ Validation              → Bean Validation
//    ✓ Lombok                  → boilerplate reduction
//    ✓ Spring Boot Actuator    → health/metrics endpoints
//    ✓ Spring Boot DevTools    → hot reload during development
//
// 7. Click "GENERATE"  → downloads user-service.zip
//
// ── Resulting ZIP structure ───────────────────────────
// user-service/
// ├── pom.xml
// ├── .gitignore
// ├── HELP.md
// └── src/
//     ├── main/
//     │   ├── java/com/example/userservice/
//     │   │   └── UserServiceApplication.java
//     │   └── resources/
//     │       └── application.properties
//     └── test/
//         └── java/com/example/userservice/
//             └── UserServiceApplicationTests.java`
    },
    {
      step: 2,
      title: "Generated Files — pom.xml and Main Class",
      explanation:
        "Initializr generates a complete, valid pom.xml and main class. " +
        "You can run the project immediately with mvn spring-boot:run even before writing any business logic.",
      code: `<!-- ── Generated pom.xml (trimmed) ──────────────────── -->
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" ...>
    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.5</version>
        <relativePath/>
    </parent>

    <groupId>com.example</groupId>
    <artifactId>user-service</artifactId>
    <version>0.0.1-SNAPSHOT</version>

    <properties>
        <java.version>17</java.version>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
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
</project>

// ── Generated main class ─────────────────────────────
// src/main/java/com/example/userservice/UserServiceApplication.java
package com.example.userservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class UserServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(UserServiceApplication.class, args);
    }
}`
    },
    {
      step: 3,
      title: "Initializr REST API and IDE Integration",
      explanation:
        "Spring Initializr exposes a REST API, so you can generate projects from the command line with curl or HTTPie. " +
        "IntelliJ IDEA and STS/Eclipse integrate Initializr directly into their new-project wizards.",
      code: `# ── Generate a project via curl (no browser needed) ─────
curl https://start.spring.io/starter.zip \\
  -d type=maven-project \\
  -d language=java \\
  -d bootVersion=3.2.5 \\
  -d groupId=com.example \\
  -d artifactId=payment-service \\
  -d packageName=com.example.payment \\
  -d javaVersion=17 \\
  -d dependencies=web,data-jpa,mysql,validation,lombok \\
  -o payment-service.zip

# Then unzip and open:
# unzip payment-service.zip -d payment-service
# cd payment-service
# mvn spring-boot:run

# ── IntelliJ IDEA ─────────────────────────────────────
# File → New → Project → Spring Initializr
# (IntelliJ calls start.spring.io internally)

# ── Spring Tool Suite (STS / Eclipse) ─────────────────
# File → New → Spring Starter Project
# (STS calls start.spring.io internally)

# ── VS Code ──────────────────────────────────────────
# Install "Spring Initializr Java Support" extension
# Ctrl+Shift+P → "Spring Initializr: Create a Maven Project"

# ── Get a list of all available starters ─────────────
curl https://start.spring.io/dependencies
# Returns JSON with every available starter, its description,
# and the Spring Boot versions that support it.`
    }
  ],

  keyTakeaways: [
    "Spring Initializr at start.spring.io generates a complete, ready-to-import Spring Boot project in seconds",
    "You choose build tool, language, Spring Boot version, Java version, and starter dependencies via a GUI or REST API",
    "The generated ZIP includes pom.xml, the main class, application.properties, .gitignore, and a test class",
    "IntelliJ IDEA, STS, and VS Code all integrate Initializr into their new-project wizards",
    "Use the Initializr REST API with curl to script project generation in CI/CD pipelines or team bootstrap scripts"
  ],

  practiceQuestions: [
    mcq(
      "dm-initializr-q1",
      "Which URL is the official Spring Initializr web interface?",
      [
        "https://spring.io/initializr",
        "https://start.spring.io",
        "https://init.spring.io",
        "https://generate.spring.io"
      ],
      1,
      "The official Spring Initializr is hosted at https://start.spring.io. It is maintained by the Spring team at VMware/Broadcom and always reflects the latest stable Spring Boot releases."
    ),
    coding(
      "dm-initializr-q2",
      "Write a curl command that uses the Spring Initializr REST API to generate a Maven project named 'book-service' with groupId 'com.library', Java 17, Spring Boot 3.2.5, and dependencies: web, data-jpa, and validation. Save the result as book-service.zip.",
      `# TODO: write the curl command`,
      `curl https://start.spring.io/starter.zip \\
  -d type=maven-project \\
  -d language=java \\
  -d bootVersion=3.2.5 \\
  -d groupId=com.library \\
  -d artifactId=book-service \\
  -d packageName=com.library.bookservice \\
  -d javaVersion=17 \\
  -d dependencies=web,data-jpa,validation \\
  -o book-service.zip`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const SB_BASICS_PART1B = {
  "spring-boot-basics::sb-project-structure::src-main-java": TOPIC_SRC_MAIN_JAVA,
  "spring-boot-basics::sb-project-structure::src-main-resources": TOPIC_SRC_MAIN_RESOURCES,
  "spring-boot-basics::sb-project-structure::pom-xml": TOPIC_POM_XML,
  "spring-boot-basics::sb-project-structure::app-properties": TOPIC_APP_PROPERTIES,
  "spring-boot-basics::sb-dependency-mgmt::starter-deps": TOPIC_STARTER_DEPS,
  "spring-boot-basics::sb-dependency-mgmt::maven-deps": TOPIC_MAVEN_DEPS,
  "spring-boot-basics::sb-dependency-mgmt::spring-initializr": TOPIC_SPRING_INITIALIZR,
};
