// topicsAdvancedJava_part7.js — Advanced Java: Maven, Logging, Testing
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── MAVEN ───────────────────────────────────────────────────────────────────

const TOPIC_MAVEN_INTRO = {
  id: "maven-intro",
  title: "Introduction to Maven",
  section: "maven",
  prev: "load-balancing",
  next: "maven-lifecycle",
  conceptSteps: [
    {
      title: "What Is Maven?",
      content:
        "Maven is a build automation and dependency management tool for Java projects. It follows the **Convention over Configuration** principle: by using a standard directory layout (src/main/java for source, src/main/resources for resources, src/test/java for tests, target/ for compiled output), you need minimal configuration to get a working build. This contrasts with Ant, where every step must be explicitly scripted.",
    },
    {
      title: "Maven Coordinates (GAV)",
      content:
        "Every Maven artifact is uniquely identified by three coordinates — **groupId** (reverse domain, e.g. com.example), **artifactId** (project name, e.g. my-app), and **version** (e.g. 1.0.0). Together they form the GAV tuple. Maven uses these to locate artifacts in the **Central Repository** (search.maven.org) or your local cache (~/.m2/repository).",
    },
    {
      title: "Core Maven Commands",
      content:
        "The most common Maven commands are: `mvn compile` (compiles source), `mvn test` (runs unit tests), `mvn package` (creates JAR/WAR in target/), `mvn install` (installs to local repository), `mvn deploy` (uploads to remote repository). Maven vs alternatives: **Gradle** uses a Groovy/Kotlin DSL and is faster with incremental builds; **Ant** is purely procedural with no dependency management. Maven remains dominant in enterprise Java.",
    },
  ],
  exercises: [
    mcq(
      "maven-intro-mcq1",
      "Which directory does Maven use for compiled class files by default?",
      ["src/main/classes", "bin/", "target/", "build/"],
      "target/",
      "Maven's Convention over Configuration places all build output — compiled classes, packaged JARs/WARs — under the target/ directory. You never need to configure this unless you want to override it."
    ),
    mcq(
      "maven-intro-mcq2",
      "What does the 'G' in Maven's GAV coordinates stand for?",
      ["Generator", "GroupId", "GlobalId", "GitHash"],
      "GroupId",
      "GAV stands for GroupId : ArtifactId : Version. GroupId is typically a reverse domain name (com.example), ArtifactId is the module name, and Version identifies the release."
    ),
    coding(
      "maven-intro-coding1",
      "Write the minimal pom.xml skeleton for a project with groupId='com.example', artifactId='hello-maven', version='1.0.0', targeting Java 21.",
      `<!-- Complete the minimal pom.xml -->
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
                             http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <!-- TODO: add modelVersion, groupId, artifactId, version -->
  <!-- TODO: add properties to set maven.compiler.source/target to 21 -->
</project>`,
      `<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
                             http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>

  <groupId>com.example</groupId>
  <artifactId>hello-maven</artifactId>
  <version>1.0.0</version>
  <packaging>jar</packaging>

  <properties>
    <maven.compiler.source>21</maven.compiler.source>
    <maven.compiler.target>21</maven.compiler.target>
  </properties>
</project>`
    ),
  ],
};

const TOPIC_MAVEN_LIFECYCLE = {
  id: "maven-lifecycle",
  title: "Maven Lifecycle",
  section: "maven",
  prev: "maven-intro",
  next: "pom-xml",
  conceptSteps: [
    {
      title: "The Three Built-in Lifecycles",
      content:
        "Maven defines three built-in lifecycles: **default** (handles project build and deployment), **clean** (cleans previous build output), and **site** (generates project documentation). Each lifecycle is independent — running `mvn clean package` executes the clean lifecycle then the default lifecycle up to the package phase.",
    },
    {
      title: "Default Lifecycle Phases",
      content:
        "The default lifecycle phases execute in strict order: **validate** → **compile** → **test** → **package** → **verify** → **install** → **deploy**. Running any phase automatically runs all previous phases. For example, `mvn package` runs validate, compile, test, and then package. Use `mvn -DskipTests=true package` to skip the test phase when needed (e.g. quick iteration).",
    },
    {
      title: "Plugin Goals and Phase Binding",
      content:
        "Each phase is implemented by **plugin goals** bound to it. For example, the `compile` phase invokes `maven-compiler-plugin:compile`, and the `test` phase invokes `maven-surefire-plugin:test`. The **clean lifecycle** has three phases: pre-clean → clean → post-clean, and `maven-clean-plugin:clean` binds to the clean phase. You can also invoke a plugin goal directly: `mvn compiler:compile`.",
    },
  ],
  exercises: [
    mcq(
      "maven-lifecycle-mcq1",
      "If you run 'mvn verify', which phases are executed?",
      [
        "Only the verify phase",
        "validate, compile, test, package, verify",
        "compile, test, package",
        "validate, compile, package, verify",
      ],
      "validate, compile, test, package, verify",
      "Maven executes all phases up to and including the specified phase. 'mvn verify' runs validate → compile → test → package → verify in that order."
    ),
    mcq(
      "maven-lifecycle-mcq2",
      "Which Maven flag skips test execution without skipping test compilation?",
      ["-DskipTests=true", "-Dmaven.test.skip=true", "--no-tests", "-DnoTests"],
      "-DskipTests=true",
      "-DskipTests=true skips running tests but still compiles them (maven-surefire-plugin skips). -Dmaven.test.skip=true skips both compilation and execution of tests."
    ),
    coding(
      "maven-lifecycle-coding1",
      "Write a shell script snippet that: (1) runs the clean lifecycle, (2) runs the default lifecycle up to 'package' skipping tests, and (3) prints the jar filename found in target/.",
      `#!/bin/bash
# TODO: clean the project
# TODO: package without running tests
# TODO: print the jar file name from target/`,
      `#!/bin/bash
# Clean previous build output
mvn clean

# Package, skipping test execution
mvn package -DskipTests=true

# Print the produced JAR filename
echo "Produced artifact:"
ls target/*.jar`
    ),
  ],
};

const TOPIC_POM_XML = {
  id: "pom-xml",
  title: "pom.xml",
  section: "maven",
  prev: "maven-lifecycle",
  next: "maven-deps",
  conceptSteps: [
    {
      title: "Project Object Model Structure",
      content:
        "pom.xml is Maven's **Project Object Model** — an XML file that describes your project. Mandatory elements: `<modelVersion>4.0.0</modelVersion>`, `<groupId>`, `<artifactId>`, `<version>`. Optional but common: `<packaging>` (jar/war/pom, default jar), `<name>`, `<description>`. The `<properties>` block lets you define reusable values: `<java.version>21</java.version>` referenced elsewhere as `${java.version}`.",
    },
    {
      title: "Parent POM and Inheritance",
      content:
        "A `<parent>` block inherits configuration from a parent POM. Spring Boot projects inherit from `spring-boot-starter-parent`, which provides managed dependency versions, plugin configuration, and sensible defaults — so you don't need to specify versions for Spring Boot starters. Multi-module projects have a root POM with `<packaging>pom</packaging>` that lists child modules in `<modules>`.",
    },
    {
      title: "Effective POM and Key Sections",
      content:
        "Run `mvn help:effective-pom` to see the fully resolved POM after inheritance and defaults are applied — useful for debugging. Key sections: `<dependencies>` declares project dependencies, `<build><plugins>` configures build plugins, `<repositories>` adds custom artifact repositories. The effective POM reveals all implicit plugin versions and configurations inherited from parent POMs and Maven's super POM.",
    },
  ],
  exercises: [
    mcq(
      "pom-xml-mcq1",
      "What is the default value of <packaging> in a pom.xml if omitted?",
      ["war", "pom", "jar", "ear"],
      "jar",
      "When <packaging> is not specified, Maven defaults to 'jar'. You only need to set it explicitly when producing a WAR (web app), POM (parent/aggregator), EAR, or other artifact type."
    ),
    mcq(
      "pom-xml-mcq2",
      "Which command shows the fully resolved pom.xml including all inherited settings?",
      [
        "mvn pom:show",
        "mvn help:effective-pom",
        "mvn dependency:list",
        "mvn validate",
      ],
      "mvn help:effective-pom",
      "mvn help:effective-pom merges the project POM, parent POMs, and Maven's super POM to display the complete resolved configuration. This is invaluable for debugging unexpected behavior."
    ),
    coding(
      "pom-xml-coding1",
      "Write the <parent> block and a <properties> section for a Spring Boot 3.2.0 project targeting Java 21.",
      `<project>
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>demo</artifactId>
  <version>0.0.1-SNAPSHOT</version>

  <!-- TODO: add parent block for spring-boot-starter-parent 3.2.0 -->
  <!-- TODO: add properties block with java.version=21 -->
</project>`,
      `<project>
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>demo</artifactId>
  <version>0.0.1-SNAPSHOT</version>

  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.2.0</version>
    <relativePath/> <!-- lookup parent from repository -->
  </parent>

  <properties>
    <java.version>21</java.version>
  </properties>
</project>`
    ),
  ],
};

const TOPIC_MAVEN_DEPS = {
  id: "maven-deps",
  title: "Dependencies",
  section: "maven",
  prev: "pom-xml",
  next: "maven-plugins",
  conceptSteps: [
    {
      title: "Dependency Scopes",
      content:
        "Each dependency has a `<scope>` controlling when it is on the classpath: **compile** (default — always available), **provided** (compile-time only, container provides at runtime — e.g. servlet-api), **runtime** (not needed to compile but needed to run — e.g. JDBC driver), **test** (only during testing — e.g. JUnit, Mockito), **system** (local JAR, avoid), **import** (for BOMs in dependencyManagement). Proper scoping keeps your runtime classpath lean.",
    },
    {
      title: "Transitive Dependencies and the Dependency Tree",
      content:
        "Maven automatically pulls **transitive dependencies** — dependencies of your dependencies. Run `mvn dependency:tree` to visualize the full tree and spot conflicts. Use `<exclusions>` within a dependency to block a specific transitive artifact (e.g. exclude commons-logging when using SLF4J). Maven's **nearest-wins** strategy resolves version conflicts: the dependency declared closest to your project in the tree wins.",
    },
    {
      title: "BOM — Bill of Materials",
      content:
        "A **BOM** (Bill of Materials) is a special POM with `<packaging>pom</packaging>` and a `<dependencyManagement>` section that declares aligned versions of a group of libraries. Import it in your `<dependencyManagement>` with `<scope>import</scope>` and `<type>pom</type>`. After that, you can declare BOM-managed dependencies without specifying versions. Spring Boot's parent POM acts as a BOM. `spring-boot-dependencies` is a popular standalone BOM.",
    },
  ],
  exercises: [
    mcq(
      "maven-deps-mcq1",
      "Which scope should you use for a JDBC driver dependency?",
      ["compile", "provided", "runtime", "test"],
      "runtime",
      "A JDBC driver is not needed at compile time (you compile against the JDBC API in the JDK). It is only needed at runtime to actually connect to the database, making 'runtime' the correct scope."
    ),
    mcq(
      "maven-deps-mcq2",
      "Which command visualizes the full transitive dependency tree?",
      [
        "mvn dependencies:show",
        "mvn dependency:tree",
        "mvn help:dependencies",
        "mvn list:deps",
      ],
      "mvn dependency:tree",
      "mvn dependency:tree invokes the maven-dependency-plugin's tree goal, printing a tree of all direct and transitive dependencies along with their resolved versions and scopes."
    ),
    coding(
      "maven-deps-coding1",
      "Write the <dependencies> block that adds: (1) spring-boot-starter-web (compile scope, no version needed), (2) mysql-connector-j at runtime scope, (3) spring-boot-starter-test at test scope.",
      `<dependencies>
  <!-- TODO: spring-boot-starter-web (compile) -->
  <!-- TODO: mysql-connector-j (runtime) -->
  <!-- TODO: spring-boot-starter-test (test) -->
</dependencies>`,
      `<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
    <!-- version managed by spring-boot-starter-parent -->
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
    ),
  ],
};

const TOPIC_MAVEN_PLUGINS = {
  id: "maven-plugins",
  title: "Plugins",
  section: "maven",
  prev: "maven-deps",
  next: "build-mgmt",
  conceptSteps: [
    {
      title: "Maven Is Plugin-Based",
      content:
        "Maven's core is nearly empty — all real work is done by **plugins**. Core plugins: `maven-compiler-plugin` (compiles Java source, configure Java version here), `maven-surefire-plugin` (runs unit tests), `maven-jar-plugin` (packages the JAR), `maven-war-plugin` (packages WAR files). Plugins are configured in `<build><plugins>` and expose **goals** invoked as `pluginPrefix:goal` (e.g. `compiler:compile`).",
    },
    {
      title: "Spring Boot and Utility Plugins",
      content:
        "The **spring-boot-maven-plugin** is essential for Spring Boot apps: it creates an executable fat JAR (all dependencies bundled), enables `mvn spring-boot:run` to start the app, and adds build info. The **exec-maven-plugin** can run any Java main class during the build. The **checkstyle-plugin** enforces code style rules. Plugins can bind additional goals to lifecycle phases or be invoked directly.",
    },
    {
      title: "Plugin Configuration",
      content:
        "Configure plugins inside `<build><plugins><plugin>`. Specify `<groupId>`, `<artifactId>`, `<version>`, and `<configuration>` for plugin-specific settings. Example: configure `maven-compiler-plugin` to use Java 21 with `<source>21</source><target>21</target>` (or use `<release>21</release>` which sets both). Use `<executions>` to bind a goal to a specific lifecycle phase with custom configuration.",
    },
  ],
  exercises: [
    mcq(
      "maven-plugins-mcq1",
      "Which plugin creates an executable fat JAR for a Spring Boot application?",
      [
        "maven-jar-plugin",
        "maven-assembly-plugin",
        "spring-boot-maven-plugin",
        "maven-shade-plugin",
      ],
      "spring-boot-maven-plugin",
      "The spring-boot-maven-plugin repackages the standard JAR into a fat JAR containing all dependencies, the application classes, and a custom launcher. This makes the JAR self-contained and runnable with 'java -jar app.jar'."
    ),
    mcq(
      "maven-plugins-mcq2",
      "Which plugin runs JUnit tests during the Maven build?",
      [
        "maven-test-plugin",
        "maven-surefire-plugin",
        "maven-junit-plugin",
        "maven-compiler-plugin",
      ],
      "maven-surefire-plugin",
      "maven-surefire-plugin binds to the 'test' phase of the default lifecycle. It discovers and runs unit tests (JUnit 4/5, TestNG), generates reports, and fails the build if tests fail."
    ),
    coding(
      "maven-plugins-coding1",
      "Write the <build><plugins> block to configure maven-compiler-plugin to use Java 21 (using <release>) and include the spring-boot-maven-plugin.",
      `<build>
  <plugins>
    <!-- TODO: configure maven-compiler-plugin for Java 21 using <release> -->
    <!-- TODO: add spring-boot-maven-plugin -->
  </plugins>
</build>`,
      `<build>
  <plugins>
    <plugin>
      <groupId>org.apache.maven.plugins</groupId>
      <artifactId>maven-compiler-plugin</artifactId>
      <version>3.11.0</version>
      <configuration>
        <release>21</release>
      </configuration>
    </plugin>

    <plugin>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-maven-plugin</artifactId>
    </plugin>
  </plugins>
</build>`
    ),
  ],
};

const TOPIC_BUILD_MGMT = {
  id: "build-mgmt",
  title: "Build Management",
  section: "maven",
  prev: "maven-plugins",
  next: "log4j",
  conceptSteps: [
    {
      title: "Maven Profiles",
      content:
        "**Profiles** allow environment-specific build configuration. Define profiles in `<profiles>` with a unique `<id>`. Activate with `mvn package -Pprod` or automatically by OS, JDK version, or a property. Use cases: different database URLs for dev/staging/prod, enabling extra plugins for release builds, or filtering resource files. Profiles can add dependencies, set properties, and configure plugins.",
    },
    {
      title: "Settings and Local Repository",
      content:
        "Maven's global settings live in `~/.m2/settings.xml` (user-level) and `${MAVEN_HOME}/conf/settings.xml` (system-level). settings.xml configures: **credentials** for private repositories (servers), **mirrors** (redirect Central to a corporate proxy), **proxies** for HTTP access, and **active profiles**. The **local repository** at `~/.m2/repository` caches all downloaded artifacts. Enterprise teams use **repository managers** like Nexus or Artifactory to proxy and host artifacts.",
    },
    {
      title: "Dependency Management and CI Integration",
      content:
        "The `<dependencyManagement>` section in a parent POM declares dependency versions without actually adding them to the classpath — child modules inherit these versions and just declare `<groupId>` and `<artifactId>`. This centralizes version governance. In CI pipelines (e.g. Jenkins), the typical command is `mvn clean deploy` to build, test, and publish the artifact to Nexus/Artifactory. Use `mvn -B` (batch mode) in CI to disable interactive prompts.",
    },
  ],
  exercises: [
    mcq(
      "build-mgmt-mcq1",
      "Where does Maven store the local artifact cache by default?",
      [
        "~/.maven/cache",
        "~/.m2/repository",
        "/usr/local/maven/repo",
        "./target/repository",
      ],
      "~/.m2/repository",
      "Maven downloads and caches all artifacts (JARs, POMs) in ~/.m2/repository. This means each artifact is downloaded only once per machine. The location can be changed in settings.xml via <localRepository>."
    ),
    mcq(
      "build-mgmt-mcq2",
      "What is the purpose of <dependencyManagement> in a parent POM?",
      [
        "It adds all listed dependencies to child module classpaths",
        "It declares dependency versions centrally without pulling them into child modules",
        "It prevents child modules from adding new dependencies",
        "It replaces the <dependencies> section",
      ],
      "It declares dependency versions centrally without pulling them into child modules",
      "<dependencyManagement> is a 'version registry'. Child modules still need to declare the dependency in <dependencies>, but they omit the <version> — it is inherited from the parent's <dependencyManagement>. This prevents version sprawl across a multi-module project."
    ),
    coding(
      "build-mgmt-coding1",
      "Write a Maven profile named 'prod' that sets a property 'db.url' to 'jdbc:mysql://prod-server/mydb' and activates when the system property 'env' equals 'prod'.",
      `<profiles>
  <!-- TODO: define 'prod' profile
       - activation: when system property env=prod
       - properties: db.url = jdbc:mysql://prod-server/mydb -->
</profiles>`,
      `<profiles>
  <profile>
    <id>prod</id>
    <activation>
      <property>
        <name>env</name>
        <value>prod</value>
      </property>
    </activation>
    <properties>
      <db.url>jdbc:mysql://prod-server/mydb</db.url>
    </properties>
  </profile>
</profiles>`
    ),
  ],
};

// ─── LOGGING ─────────────────────────────────────────────────────────────────

const TOPIC_LOG4J = {
  id: "log4j",
  title: "Log4j",
  section: "logging",
  prev: "build-mgmt",
  next: "slf4j",
  conceptSteps: [
    {
      title: "Log4j 2 Architecture",
      content:
        "Always use **Log4j 2** (not 1.x, which reached end-of-life and has the Log4Shell vulnerability in 2.x before 2.15.0 — use 2.20+ for safety). Log4j 2's architecture has three components: **Logger** (named hierarchy based on class names, e.g. com.example.MyClass), **Appender** (output destination — ConsoleAppender, FileAppender, RollingFileAppender, AsyncAppender), and **Layout** (format — PatternLayout, JsonLayout). Add both `log4j-core` and `log4j-api` dependencies.",
    },
    {
      title: "Using Log4j 2 in Code",
      content:
        "Obtain a logger with `LogManager.getLogger(MyClass.class)`. Then call level-specific methods: `log.debug(\"msg\")`, `log.info(\"msg\")`, `log.warn(\"msg\")`, `log.error(\"msg\", exception)`, `log.fatal(\"msg\")`. Configuration is in `log4j2.xml` on the classpath. The logger hierarchy means setting the level on `com.example` applies to all child loggers (`com.example.service`, `com.example.repo`, etc.) unless overridden.",
    },
    {
      title: "Async Loggers and Performance",
      content:
        "Log4j 2's standout feature is **asynchronous loggers** powered by the LMAX Disruptor ring buffer. Async loggers are 6-68x faster than synchronous logging because the application thread only writes to the ring buffer and returns immediately — a background thread handles I/O. Configure with `<AsyncLogger>` or make all loggers async with `-Dlog4j2.contextSelector=org.apache.logging.log4j.core.async.AsyncLoggerContextSelector`. Log4j 2 significantly outperforms Logback in async scenarios.",
    },
  ],
  exercises: [
    mcq(
      "log4j-mcq1",
      "Which two Maven artifacts must you include to use Log4j 2?",
      [
        "log4j-core and log4j-api",
        "log4j and log4j-extras",
        "log4j2-core and log4j2-impl",
        "log4j-api and slf4j-api",
      ],
      "log4j-core and log4j-api",
      "Log4j 2 separates the API (log4j-api — what your code compiles against) from the implementation (log4j-core — the actual logging engine). This separation allows you to swap the logging implementation without changing application code."
    ),
    mcq(
      "log4j-mcq2",
      "What makes Log4j 2's async loggers significantly faster than synchronous loggers?",
      [
        "They compress log messages before writing",
        "They use LMAX Disruptor ring buffer so the app thread does not wait for I/O",
        "They skip lower-priority log levels entirely",
        "They batch messages every 100ms",
      ],
      "They use LMAX Disruptor ring buffer so the app thread does not wait for I/O",
      "The LMAX Disruptor is a high-performance inter-thread messaging library. The application thread writes to a pre-allocated ring buffer (nanoseconds) and returns. A separate thread reads from the buffer and performs the actual I/O, decoupling logging latency from application latency."
    ),
    coding(
      "log4j-coding1",
      "Write a Java class 'OrderService' that uses Log4j 2 directly (not SLF4J) to log an INFO message when an order is created and an ERROR message with the exception when creation fails.",
      `import // TODO: import Log4j 2 classes

public class OrderService {
    // TODO: declare and initialize the logger

    public void createOrder(String orderId) {
        try {
            // simulate work
            if (orderId == null) throw new IllegalArgumentException("orderId is null");
            // TODO: log INFO "Order created: {orderId}"
        } catch (Exception e) {
            // TODO: log ERROR "Failed to create order: {orderId}" with exception
        }
    }
}`,
      `import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public class OrderService {
    private static final Logger log = LogManager.getLogger(OrderService.class);

    public void createOrder(String orderId) {
        try {
            if (orderId == null) throw new IllegalArgumentException("orderId is null");
            log.info("Order created: {}", orderId);
        } catch (Exception e) {
            log.error("Failed to create order: {}", orderId, e);
        }
    }
}`
    ),
  ],
};

const TOPIC_SLF4J = {
  id: "slf4j",
  title: "SLF4J",
  section: "logging",
  prev: "log4j",
  next: "logging-levels",
  conceptSteps: [
    {
      title: "SLF4J as a Logging Facade",
      content:
        "**SLF4J** (Simple Logging Facade for Java) is an abstraction layer — your application code imports only `slf4j-api` and never directly references Log4j 2 or Logback. The actual implementation is swapped at runtime by including a **binding** JAR (`logback-classic` or `log4j-slf4j2-impl`). This means you can switch logging backends without changing a single line of application code — just swap the dependency in pom.xml.",
    },
    {
      title: "Using SLF4J — Parameterized Logging",
      content:
        "Obtain a logger: `private static final Logger log = LoggerFactory.getLogger(MyClass.class);`. SLF4J's killer feature is **parameterized logging**: `log.info(\"User {} logged in at {}\", user, time)`. The `{}` placeholders are only substituted if the log level is enabled — no string concatenation occurs otherwise. This is more efficient than `log.info(\"User \" + user + \" logged in at \" + time)` which always builds the string regardless of level.",
    },
    {
      title: "Spring Boot Default and Bridges",
      content:
        "Spring Boot uses **SLF4J + Logback** by default (included via `spring-boot-starter-logging`). For projects that mix libraries using different logging APIs (java.util.logging, Apache Commons Logging, Log4j 1.x), SLF4J provides **bridge JARs**: `jcl-over-slf4j`, `log4j-over-slf4j`, `jul-to-slf4j` redirect those calls through SLF4J. **Lombok's `@Slf4j` annotation** auto-generates `private static final Logger log = LoggerFactory.getLogger(MyClass.class);` so you just use `log` directly.",
    },
  ],
  exercises: [
    mcq(
      "slf4j-mcq1",
      "Why is parameterized logging (log.info(\"User {}\", user)) preferred over string concatenation?",
      [
        "It uses less memory for the Logger object",
        "String concatenation is only performed if the log level is enabled",
        "It automatically sanitizes the user input",
        "It is required by the SLF4J specification",
      ],
      "String concatenation is only performed if the log level is enabled",
      "With concatenation, 'User ' + user.toString() always executes even if INFO is disabled. With parameterized logging, SLF4J checks the level first; if disabled, the arguments are never converted to strings. This avoids wasted CPU cycles in production where DEBUG may be off."
    ),
    mcq(
      "slf4j-mcq2",
      "Which SLF4J bridge should you add when a dependency uses Apache Commons Logging?",
      ["slf4j-jcl", "jcl-over-slf4j", "commons-to-slf4j", "log4j-over-slf4j"],
      "jcl-over-slf4j",
      "jcl-over-slf4j is a drop-in replacement for commons-logging that redirects all JCL log calls to SLF4J. You exclude commons-logging from the dependency and add jcl-over-slf4j so everything flows through your single SLF4J binding."
    ),
    coding(
      "slf4j-coding1",
      "Write a 'PaymentService' class using SLF4J with parameterized logging. Log DEBUG when starting payment processing, INFO on success, and WARN when amount exceeds 10000.",
      `// TODO: import SLF4J classes

public class PaymentService {
    // TODO: declare SLF4J logger

    public void processPayment(String userId, double amount) {
        // TODO: DEBUG log "Processing payment for user {} amount {}"
        if (amount > 10_000) {
            // TODO: WARN log "Large transaction: user {} amount {}"
        }
        // ... process ...
        // TODO: INFO log "Payment successful for user {} amount {}"
    }
}`,
      `import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class PaymentService {
    private static final Logger log = LoggerFactory.getLogger(PaymentService.class);

    public void processPayment(String userId, double amount) {
        log.debug("Processing payment for user {} amount {}", userId, amount);
        if (amount > 10_000) {
            log.warn("Large transaction: user {} amount {}", userId, amount);
        }
        // ... process ...
        log.info("Payment successful for user {} amount {}", userId, amount);
    }
}`
    ),
  ],
};

const TOPIC_LOGGING_LEVELS = {
  id: "logging-levels",
  title: "Logging Levels",
  section: "logging",
  prev: "slf4j",
  next: "logging-config",
  conceptSteps: [
    {
      title: "Level Hierarchy",
      content:
        "Log levels in ascending severity: **TRACE** (finest detail, loop iterations), **DEBUG** (developer diagnostics), **INFO** (business events, app state changes), **WARN** (recoverable issues, deprecated usage), **ERROR** (unexpected failures, exceptions), **FATAL** (Log4j only — critical failure, app may not recover). Setting a logger's level to INFO means only INFO, WARN, ERROR, and FATAL messages pass through; TRACE and DEBUG are suppressed.",
    },
    {
      title: "Logger Hierarchy and MDC",
      content:
        "Loggers form a hierarchy by dot-separated names. The **root logger** is the ultimate parent. Setting `com.myapp` to DEBUG automatically applies to `com.myapp.service`, `com.myapp.repository`, etc. **MDC** (Mapped Diagnostic Context) lets you attach contextual data (like a request's correlationId or userId) to the current thread's logging context: `MDC.put(\"correlationId\", uuid)`. Every subsequent log statement on that thread automatically includes the correlationId in its output.",
    },
    {
      title: "Logging Best Practices",
      content:
        "Key guidelines: Use **DEBUG** for developer details you want when diagnosing issues. Use **INFO** for business-significant events (order placed, user registered). Use **WARN** for situations that are wrong but handled (retry attempt, degraded mode). Use **ERROR** for exceptions that affect a user or operation, always including the exception object as the last argument so the stack trace is captured. **Never log passwords, tokens, credit card numbers, or PII** — this is a security requirement in all regulated environments.",
    },
  ],
  exercises: [
    mcq(
      "logging-levels-mcq1",
      "You set the root logger level to WARN. Which messages will appear in the logs?",
      [
        "TRACE, DEBUG, INFO, WARN, ERROR",
        "WARN and ERROR only",
        "WARN, ERROR, and FATAL",
        "Only ERROR",
      ],
      "WARN, ERROR, and FATAL",
      "When the threshold is WARN, only messages at WARN severity or higher pass through. In Log4j 2's level ordering (TRACE < DEBUG < INFO < WARN < ERROR < FATAL), setting WARN allows WARN, ERROR, and FATAL. INFO and below are suppressed."
    ),
    mcq(
      "logging-levels-mcq2",
      "What is MDC used for in logging?",
      [
        "Measuring log message delivery latency",
        "Attaching contextual key-value pairs (e.g. correlationId) to all log lines for the current thread",
        "Masking sensitive data before it reaches appenders",
        "Configuring log levels at runtime without restart",
      ],
      "Attaching contextual key-value pairs (e.g. correlationId) to all log lines for the current thread",
      "MDC (Mapped Diagnostic Context) stores a thread-local Map. When a request arrives, you put context (correlationId, userId, tenantId) into MDC. Your log pattern includes %X{correlationId}, so every log line in that request thread automatically carries the correlation ID, making distributed tracing much easier."
    ),
    coding(
      "logging-levels-coding1",
      "Write a filter method that adds a correlationId to MDC at the start of each request and removes it at the end, using SLF4J MDC.",
      `import // TODO: import MDC and UUID

public class CorrelationFilter {
    public void doFilter(Object request, Object response) {
        // TODO: generate UUID correlationId
        // TODO: put correlationId into MDC under key "correlationId"
        try {
            // TODO: simulate passing to next filter/handler
            System.out.println("Handling request...");
        } finally {
            // TODO: remove correlationId from MDC
        }
    }
}`,
      `import org.slf4j.MDC;
import java.util.UUID;

public class CorrelationFilter {
    public void doFilter(Object request, Object response) {
        String correlationId = UUID.randomUUID().toString();
        MDC.put("correlationId", correlationId);
        try {
            // Pass to next filter/handler
            System.out.println("Handling request...");
        } finally {
            MDC.remove("correlationId");
        }
    }
}`
    ),
  ],
};

const TOPIC_LOGGING_CONFIG = {
  id: "logging-config",
  title: "Logging Configuration",
  section: "logging",
  prev: "logging-levels",
  next: "junit",
  conceptSteps: [
    {
      title: "logback.xml Structure",
      content:
        "Spring Boot's default logging uses **Logback** configured via `logback.xml` (or `logback-spring.xml` for Spring profile integration). Structure: `<configuration>` root, `<appender>` elements defining output destinations with `<encoder><pattern>` for format, and `<root level=\"INFO\">` binding appenders to the root logger. Pattern tokens: `%d{HH:mm:ss.SSS}` (timestamp), `%-5level` (padded level), `%logger{36}` (class name shortened to 36 chars), `%msg%n` (message + newline), `%X{correlationId}` (MDC value).",
    },
    {
      title: "Rolling File Appender",
      content:
        "For production, use `RollingFileAppender` with `TimeBasedRollingPolicy` to rotate log files daily and limit retention: `<fileNamePattern>logs/app-%d{yyyy-MM-dd}.log.gz</fileNamePattern>` with `<maxHistory>30</maxHistory>` keeps 30 days of compressed logs. `SizeAndTimeBasedRollingPolicy` adds size limits per file. Never write unbounded log files in production — disk fills and services crash.",
    },
    {
      title: "application.properties Configuration",
      content:
        "Spring Boot also supports logging configuration in `application.properties` for simple cases: `logging.level.com.myapp=DEBUG` sets a package level, `logging.level.root=WARN` sets the root, `logging.file.name=logs/app.log` writes to a file, `logging.pattern.console=%d{HH:mm:ss} %-5level %logger{36} - %msg%n` customizes the console pattern. For production-grade configuration (rolling files, multiple appenders, async), use a dedicated `logback-spring.xml`.",
    },
  ],
  exercises: [
    mcq(
      "logging-config-mcq1",
      "Which logback.xml appender class should you use to automatically rotate log files daily?",
      [
        "FileAppender",
        "ConsoleAppender",
        "RollingFileAppender",
        "AsyncAppender",
      ],
      "RollingFileAppender",
      "RollingFileAppender combined with TimeBasedRollingPolicy (or SizeAndTimeBasedRollingPolicy) rotates log files based on time and/or size. FileAppender writes to a single file indefinitely, which will fill the disk in production."
    ),
    mcq(
      "logging-config-mcq2",
      "In application.properties, how do you set the log level for the package 'com.myapp.service' to DEBUG?",
      [
        "logging.debug=com.myapp.service",
        "logging.level.com.myapp.service=DEBUG",
        "log.level[com.myapp.service]=DEBUG",
        "spring.logging.com.myapp.service=DEBUG",
      ],
      "logging.level.com.myapp.service=DEBUG",
      "Spring Boot's logging properties follow the pattern logging.level.<package-or-class>=<LEVEL>. This is convenient for development but for production use a full logback-spring.xml with rolling file appenders and structured JSON output."
    ),
    coding(
      "logging-config-coding1",
      "Write a logback.xml that configures: (1) a CONSOLE appender with pattern '%d{HH:mm:ss} %-5level %logger{36} - %msg%n', (2) a rolling FILE appender rotating daily keeping 30 days, (3) root level INFO using both appenders, (4) com.myapp level DEBUG.",
      `<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <!-- TODO: CONSOLE appender -->

  <!-- TODO: FILE rolling appender (daily, 30 days retention) -->

  <!-- TODO: logger for com.myapp at DEBUG level -->

  <!-- TODO: root logger at INFO using both appenders -->
</configuration>`,
      `<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
    <encoder>
      <pattern>%d{HH:mm:ss} %-5level %logger{36} - %msg%n</pattern>
    </encoder>
  </appender>

  <appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
    <file>logs/app.log</file>
    <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
      <fileNamePattern>logs/app-%d{yyyy-MM-dd}.log.gz</fileNamePattern>
      <maxHistory>30</maxHistory>
    </rollingPolicy>
    <encoder>
      <pattern>%d{HH:mm:ss} %-5level %logger{36} - %msg%n</pattern>
    </encoder>
  </appender>

  <logger name="com.myapp" level="DEBUG"/>

  <root level="INFO">
    <appender-ref ref="CONSOLE"/>
    <appender-ref ref="FILE"/>
  </root>
</configuration>`
    ),
  ],
};

// ─── TESTING ─────────────────────────────────────────────────────────────────

const TOPIC_JUNIT = {
  id: "junit",
  title: "JUnit",
  section: "testing",
  prev: "logging-config",
  next: "test-cases",
  conceptSteps: [
    {
      title: "JUnit 5 Architecture",
      content:
        "JUnit 5 is composed of three modules: **JUnit Platform** (launcher, test engine SPI — lets other test frameworks like Spock run on the JUnit Platform), **JUnit Jupiter** (the new JUnit 5 API — `@Test`, assertions, extensions), and **JUnit Vintage** (runs JUnit 3/4 tests on the Platform for migration). `spring-boot-starter-test` includes JUnit Jupiter automatically.",
    },
    {
      title: "Core Annotations",
      content:
        "Essential annotations: `@Test` marks a test method, `@BeforeEach` / `@AfterEach` run before/after each test, `@BeforeAll` / `@AfterAll` run once for the class (static in non-@TestInstance(Lifecycle.PER_CLASS) mode), `@DisplayName(\"human readable\")` for reports, `@Disabled(\"reason\")` to skip, `@Tag(\"slow\")` for filtering. JUnit 5 changes from JUnit 4: `@Before` → `@BeforeEach`, `@After` → `@AfterEach`, `@RunWith` → `@ExtendWith`, test methods no longer need to be `public`.",
    },
    {
      title: "Parameterized and Repeated Tests",
      content:
        "**`@ParameterizedTest`** runs the same test with different inputs: use with `@ValueSource(ints={1,2,3})`, `@CsvSource({\"1,2,3\", \"4,5,9\"})` (columns map to params), or `@MethodSource(\"provideArgs\")` for complex objects. **`@RepeatedTest(5)`** runs a test N times. **`@TestMethodOrder(MethodOrderer.OrderAnnotation.class)`** with `@Order(1)` controls execution order (use sparingly — tests should be order-independent).",
    },
  ],
  exercises: [
    mcq(
      "junit-mcq1",
      "Which JUnit 5 annotation replaces JUnit 4's @RunWith?",
      ["@RunUsing", "@ExtendWith", "@TestRunner", "@UseExtension"],
      "@ExtendWith",
      "@ExtendWith is JUnit 5's extension mechanism, replacing JUnit 4's @RunWith. For example, @ExtendWith(MockitoExtension.class) integrates Mockito, and @ExtendWith(SpringExtension.class) integrates Spring (though @SpringBootTest includes this automatically)."
    ),
    mcq(
      "junit-mcq2",
      "Which annotation would you use to run the same test method with inputs 1, 2, and 3?",
      [
        "@Test with a loop inside",
        "@RepeatedTest(3)",
        "@ParameterizedTest with @ValueSource(ints={1,2,3})",
        "@TestFactory",
      ],
      "@ParameterizedTest with @ValueSource(ints={1,2,3})",
      "@ParameterizedTest combined with @ValueSource runs the test method once per value, passing each value as a parameter. @RepeatedTest runs the same test N times with no parameter variation. @TestFactory is for dynamic tests."
    ),
    coding(
      "junit-coding1",
      "Write a JUnit 5 test class for a 'Calculator.add(int,int)' method. Include: @BeforeEach setup, a basic @Test, a @ParameterizedTest with @CsvSource for multiple cases, and one @Disabled test.",
      `import // TODO: JUnit 5 imports

class CalculatorTest {
    // TODO: Calculator instance field

    // TODO: @BeforeEach setup

    // TODO: basic @Test for add(2,3)=5

    // TODO: @ParameterizedTest @CsvSource testing add with multiple pairs

    // TODO: @Disabled test stub
}`,
      `import org.junit.jupiter.api.*;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class CalculatorTest {
    private Calculator calculator;

    @BeforeEach
    void setUp() {
        calculator = new Calculator();
    }

    @Test
    @DisplayName("add(2, 3) should return 5")
    void testAddBasic() {
        Assertions.assertEquals(5, calculator.add(2, 3));
    }

    @ParameterizedTest(name = "{0} + {1} = {2}")
    @CsvSource({"1, 2, 3", "0, 0, 0", "-1, 1, 0", "100, 200, 300"})
    void testAdd(int a, int b, int expected) {
        Assertions.assertEquals(expected, calculator.add(a, b));
    }

    @Test
    @Disabled("subtract not implemented yet")
    void testSubtract() {
        Assertions.assertEquals(1, calculator.subtract(3, 2));
    }
}`
    ),
  ],
};

const TOPIC_TEST_CASES = {
  id: "test-cases",
  title: "Test Cases",
  section: "testing",
  prev: "junit",
  next: "assertions",
  conceptSteps: [
    {
      title: "AAA Pattern: Arrange-Act-Assert",
      content:
        "Every test should follow the **AAA (Arrange-Act-Assert)** pattern. **Arrange**: set up preconditions — create objects, configure mocks, prepare input data. **Act**: invoke the method under test — exactly one call. **Assert**: verify the outcome — check return values, state changes, or interactions. This pattern maps to BDD's **Given-When-Then**. Keep each test focused on one behavior; multiple assertions in one test are acceptable if they verify aspects of the same behavior.",
    },
    {
      title: "Test Naming and Isolation",
      content:
        "Good test names describe the scenario and expected outcome: `shouldReturnUserWhenValidIdProvided()`, `shouldThrowExceptionWhenIdIsNull()`, `givenEmptyList_whenAdd_thenSizeIsOne()`. **Test isolation** means tests must not share mutable state — each test gets a fresh setup via `@BeforeEach`. Use `@TempDir` (injected `Path` or `File`) for file system tests that need a clean temporary directory. `@Timeout(value=5, unit=SECONDS)` fails tests that hang.",
    },
    {
      title: "Test Pyramid and Nested Tests",
      content:
        "The **test pyramid**: many fast **unit tests** at the base, fewer **integration tests** in the middle, very few **end-to-end tests** at the top. Unit tests give fast feedback; E2E tests give confidence but are slow and fragile. **`@Nested`** inner classes group related tests within a class — great for testing a class's behavior across different states. `@TestInstance(Lifecycle.PER_CLASS)` shares one instance across tests (useful for expensive setup), allowing `@BeforeAll` on non-static methods.",
    },
  ],
  exercises: [
    mcq(
      "test-cases-mcq1",
      "In the AAA pattern, what should the 'Act' section contain?",
      [
        "All database setup and mock configuration",
        "Exactly one call to the method under test",
        "All assertions about the result",
        "Multiple method calls to build up application state",
      ],
      "Exactly one call to the method under test",
      "The Act section should contain exactly one invocation — the thing being tested. Multiple calls obscure what is actually being tested. If you need to call a method to set up state, that belongs in Arrange. Everything after the single Act call belongs in Assert."
    ),
    mcq(
      "test-cases-mcq2",
      "Which JUnit 5 annotation provides a test with a fresh temporary directory for each test?",
      ["@TempFolder", "@TempDir", "@TestDirectory", "@CleanDir"],
      "@TempDir",
      "@TempDir can be injected as a parameter or field of type Path or File. JUnit 5 creates a unique temporary directory before each test and deletes it afterwards, ensuring complete file system isolation between tests."
    ),
    coding(
      "test-cases-coding1",
      "Write a test class for 'UserService.findById(Long id)' using AAA pattern. Include: a happy path test (returns user), a null-id test (throws exception), and use @Nested to group 'WhenIdIsValid' and 'WhenIdIsInvalid' tests.",
      `import org.junit.jupiter.api.*;
// TODO: other imports

class UserServiceTest {
    private UserService userService;

    @BeforeEach
    void setUp() { /* TODO: initialize userService */ }

    @Nested
    @DisplayName("When id is valid")
    class WhenIdIsValid {
        // TODO: test that findById returns the user
    }

    @Nested
    @DisplayName("When id is invalid")
    class WhenIdIsInvalid {
        // TODO: test that findById(null) throws IllegalArgumentException
    }
}`,
      `import org.junit.jupiter.api.*;
import static org.junit.jupiter.api.Assertions.*;

class UserServiceTest {
    private UserService userService;

    @BeforeEach
    void setUp() {
        userService = new UserService();
    }

    @Nested
    @DisplayName("When id is valid")
    class WhenIdIsValid {
        @Test
        @DisplayName("should return user when valid id provided")
        void shouldReturnUserWhenValidIdProvided() {
            // Arrange
            Long id = 1L;
            // Act
            User result = userService.findById(id);
            // Assert
            assertNotNull(result);
            assertEquals(id, result.getId());
        }
    }

    @Nested
    @DisplayName("When id is invalid")
    class WhenIdIsInvalid {
        @Test
        @DisplayName("should throw exception when id is null")
        void shouldThrowExceptionWhenIdIsNull() {
            // Arrange
            Long id = null;
            // Act & Assert
            assertThrows(IllegalArgumentException.class,
                () -> userService.findById(id));
        }
    }
}`
    ),
  ],
};

const TOPIC_ASSERTIONS = {
  id: "assertions",
  title: "Assertions",
  section: "testing",
  prev: "test-cases",
  next: "mockito",
  conceptSteps: [
    {
      title: "JUnit 5 Built-in Assertions",
      content:
        "JUnit 5's `Assertions` class provides: `assertEquals(expected, actual)` / `assertNotEquals`, `assertTrue(condition)` / `assertFalse`, `assertNull(obj)` / `assertNotNull`, `assertArrayEquals(expected, actual)`, `assertIterableEquals(expected, actual)` (compares element by element), `assertTimeout(Duration.ofSeconds(2), () -> method())` (fails if too slow), `assertThrows(ExceptionClass.class, () -> code())` returns the exception for further assertion.",
    },
    {
      title: "assertAll and assertThrows",
      content:
        "**`assertAll`** groups multiple assertions and runs ALL of them even if some fail, reporting all failures at once instead of stopping at the first: `assertAll(\"user\", () -> assertEquals(\"Alice\", user.getName()), () -> assertEquals(30, user.getAge()))`. **`assertThrows`** verifies exception type and lets you inspect the exception: `Exception ex = assertThrows(IllegalArgumentException.class, () -> service.call()); assertEquals(\"id must not be null\", ex.getMessage())`.",
    },
    {
      title: "AssertJ Fluent Assertions",
      content:
        "**AssertJ** provides a fluent, readable alternative included with `spring-boot-starter-test`. `assertThat(value).isEqualTo(expected)`, `assertThat(list).hasSize(3).contains(\"Alice\").doesNotContain(\"Bob\").isSorted()`, `assertThat(string).startsWith(\"Hello\").endsWith(\"World\").containsIgnoringCase(\"ello\")`, `assertThat(exception).isInstanceOf(RuntimeException.class).hasMessageContaining(\"invalid\")`. **Hamcrest matchers** (`assertThat(value, is(5))`) are older but still widely used, especially for custom matcher composition.",
    },
  ],
  exercises: [
    mcq(
      "assertions-mcq1",
      "What is the advantage of assertAll() over multiple separate assertEquals() calls?",
      [
        "assertAll() runs faster than individual assertions",
        "assertAll() reports ALL assertion failures at once instead of stopping at the first",
        "assertAll() can assert across multiple threads",
        "assertAll() automatically retries failed assertions",
      ],
      "assertAll() reports ALL assertion failures at once instead of stopping at the first",
      "With separate assertEquals calls, the test stops at the first failure. With assertAll(), all assertions execute even if some fail, and you get a combined report. This is valuable when checking multiple properties of an object — you see all mismatches in one test run."
    ),
    mcq(
      "assertions-mcq2",
      "Which AssertJ assertion checks that a list has exactly 3 elements, contains 'Alice', and does not contain 'Bob'?",
      [
        "assertEquals(3, list.size()); assertTrue(list.contains(\"Alice\")); assertFalse(list.contains(\"Bob\"));",
        "assertThat(list).hasSize(3).contains(\"Alice\").doesNotContain(\"Bob\");",
        "assertList(list).size(3).has(\"Alice\").not(\"Bob\");",
        "assertThat(list, hasSize(3), hasItem(\"Alice\"), not(hasItem(\"Bob\")));",
      ],
      "assertThat(list).hasSize(3).contains(\"Alice\").doesNotContain(\"Bob\");",
      "AssertJ's fluent API chains assertions on the same subject, reading almost like plain English. Each chained method returns the same assertion object, allowing readable multi-condition verification in a single statement."
    ),
    coding(
      "assertions-coding1",
      "Write a test using both JUnit 5 assertAll/assertThrows AND AssertJ assertThat to verify a 'Product' object and that a null-name Product throws an exception.",
      `import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.assertj.core.api.Assertions.*;

class ProductTest {
    @Test
    void shouldCreateValidProduct() {
        Product p = new Product("Laptop", 999.99, "Electronics");
        // TODO: use assertAll to check name, price, category
    }

    @Test
    void shouldVerifyListWithAssertJ() {
        List<String> names = List.of("Laptop", "Phone", "Tablet");
        // TODO: assertThat list has size 3, contains "Phone", doesn't contain "TV"
    }

    @Test
    void shouldThrowWhenNameIsNull() {
        // TODO: assertThrows and verify the message contains "name"
    }
}`,
      `import org.junit.jupiter.api.Test;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;
import static org.assertj.core.api.Assertions.*;

class ProductTest {
    @Test
    void shouldCreateValidProduct() {
        Product p = new Product("Laptop", 999.99, "Electronics");
        assertAll("product fields",
            () -> assertEquals("Laptop", p.getName()),
            () -> assertEquals(999.99, p.getPrice()),
            () -> assertEquals("Electronics", p.getCategory())
        );
    }

    @Test
    void shouldVerifyListWithAssertJ() {
        List<String> names = List.of("Laptop", "Phone", "Tablet");
        assertThat(names)
            .hasSize(3)
            .contains("Phone")
            .doesNotContain("TV");
    }

    @Test
    void shouldThrowWhenNameIsNull() {
        IllegalArgumentException ex = assertThrows(
            IllegalArgumentException.class,
            () -> new Product(null, 10.0, "Cat")
        );
        assertThat(ex.getMessage()).containsIgnoringCase("name");
    }
}`
    ),
  ],
};

const TOPIC_MOCKITO = {
  id: "mockito",
  title: "Mockito Basics",
  section: "testing",
  prev: "assertions",
  next: "unit-testing",
  conceptSteps: [
    {
      title: "Mocks and the Core Annotations",
      content:
        "A **mock** replaces a real dependency with a controllable fake that returns configured values and records interactions. Use `@ExtendWith(MockitoExtension.class)` on the test class. `@Mock` creates a mock of a class/interface. `@InjectMocks` creates an instance of the class under test and injects `@Mock` fields into it automatically. Alternatively, use `Mockito.mock(UserRepository.class)` programmatically. Mockito works with both classes and interfaces.",
    },
    {
      title: "Stubbing and Verification",
      content:
        "**Stubbing**: configure what a mock returns — `when(mock.findById(1L)).thenReturn(Optional.of(user))`, `when(mock.save(any())).thenReturn(savedUser)`. For void methods: `doThrow(new RuntimeException()).when(mock).delete(1L)`. Use **argument matchers** for flexibility: `any()`, `anyString()`, `eq(\"exact\")`, `anyLong()`. **Verification**: confirm interactions happened — `verify(mock).findById(1L)`, `verify(mock, times(2)).save(any())`, `verify(mock, never()).delete(any())`.",
    },
    {
      title: "Spy, Captor, and Argument Matchers",
      content:
        "A **spy** wraps a real object and delegates to real methods unless stubbed: `@Spy List<String> list = new ArrayList<>()`. Use when you want mostly real behavior with a few stubbed methods. **`@Captor` ArgumentCaptor** captures arguments passed to mocks for assertion: `verify(mock).save(captor.capture()); assertEquals(\"Alice\", captor.getValue().getName())`. Never mix argument matchers and literal values in the same stubbing — use `eq()` to wrap literals: `when(mock.method(eq(\"x\"), any())).thenReturn(val)`.",
    },
  ],
  exercises: [
    mcq(
      "mockito-mcq1",
      "What does @InjectMocks do in a Mockito test?",
      [
        "It creates mock objects for all fields annotated with @Mock",
        "It creates an instance of the test subject and injects @Mock fields into it",
        "It verifies all mock interactions at the end of each test",
        "It replaces Spring dependency injection for the test context",
      ],
      "It creates an instance of the test subject and injects @Mock fields into it",
      "@InjectMocks instantiates the class under test and injects all @Mock and @Spy annotated fields using constructor injection, setter injection, or field injection (in that priority order). This avoids manually wiring dependencies in setUp()."
    ),
    mcq(
      "mockito-mcq2",
      "How do you verify that a mock method was never called?",
      [
        "verify(mock, zero()).method()",
        "verify(mock, never()).method()",
        "assertFalse(mock.wasCalled())",
        "verify(mock, times(0)).method()",
      ],
      "verify(mock, never()).method()",
      "verify(mock, never()).method() is the idiomatic Mockito way to assert a method was never invoked. While verify(mock, times(0)).method() also works, never() is more readable and expressive of intent."
    ),
    coding(
      "mockito-coding1",
      "Write a unit test for 'UserService.getUserById(Long id)' that: mocks UserRepository, stubs findById to return a user for id=1L, verifies findById was called once, and uses ArgumentCaptor to capture the saved user when calling createUser.",
      `import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Optional;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {
    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Captor
    private ArgumentCaptor<User> userCaptor;

    @Test
    void shouldReturnUserById() {
        // TODO: arrange — stub findById(1L) to return user
        // TODO: act — call userService.getUserById(1L)
        // TODO: assert — not null, correct id
        // TODO: verify findById called once with 1L
    }

    @Test
    void shouldCaptureUserOnCreate() {
        // TODO: stub save to return the passed user
        // TODO: call userService.createUser("Alice")
        // TODO: verify save called, capture argument, assert name is "Alice"
    }
}`,
      `import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Optional;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {
    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Captor
    private ArgumentCaptor<User> userCaptor;

    @Test
    void shouldReturnUserById() {
        // Arrange
        User user = new User(1L, "Alice");
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        // Act
        User result = userService.getUserById(1L);

        // Assert
        assertNotNull(result);
        assertEquals(1L, result.getId());

        // Verify
        verify(userRepository, times(1)).findById(1L);
    }

    @Test
    void shouldCaptureUserOnCreate() {
        // Arrange
        when(userRepository.save(any(User.class)))
            .thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        userService.createUser("Alice");

        // Assert via captor
        verify(userRepository).save(userCaptor.capture());
        assertEquals("Alice", userCaptor.getValue().getName());
    }
}`
    ),
  ],
};

const TOPIC_UNIT_TESTING = {
  id: "unit-testing",
  title: "Unit Testing",
  section: "testing",
  prev: "mockito",
  next: "integration-testing",
  conceptSteps: [
    {
      title: "What Unit Testing Is (and Is Not)",
      content:
        "A unit test tests a **single class in isolation** — all its dependencies are mocked or stubbed. Tests must be **fast** (milliseconds, not seconds), require **no external resources** (no database, no network, no filesystem), and give **deterministic results**. `@SpringBootTest` starts the entire Spring context and is therefore an integration test, not a unit test. The distinction matters: slow tests reduce developer feedback speed and CI throughput.",
    },
    {
      title: "What to Test",
      content:
        "Focus on: **happy path** (correct input produces correct output), **edge cases** (empty collections, zero, Integer.MAX_VALUE), **null inputs** (especially if the method does not document that nulls are forbidden), **exception paths** (ensure the right exception type and message are thrown for invalid input). What NOT to test: trivial getters/setters with no logic, framework infrastructure code (Spring's dependency injection wiring, Hibernate's SQL generation), third-party library internals.",
    },
    {
      title: "Code Coverage and TDD",
      content:
        "**JaCoCo** (Java Code Coverage) integrates with Maven via `jacoco-maven-plugin`: run `mvn verify` to generate coverage reports in `target/site/jacoco/`. Aim for ~80% coverage as a guide, not a goal — 100% coverage with weak assertions is worthless. **TDD (Test-Driven Development)** follows Red-Green-Refactor: write a failing test (Red), write the minimal code to pass it (Green), then clean up the implementation (Refactor) while keeping tests green. TDD produces more testable, focused code by design.",
    },
  ],
  exercises: [
    mcq(
      "unit-testing-mcq1",
      "Which of the following is NOT a unit test?",
      [
        "A test that mocks UserRepository and tests UserService.findById()",
        "A test annotated with @SpringBootTest that starts the full Spring context",
        "A test for a utility class with no dependencies",
        "A test using @ExtendWith(MockitoExtension.class)",
      ],
      "A test annotated with @SpringBootTest that starts the full Spring context",
      "@SpringBootTest starts the full Spring application context, loading beans, connecting to databases (unless using an in-memory DB), and wiring dependencies. This makes it an integration test — slow, requiring external resources. Unit tests isolate a single class using mocks."
    ),
    mcq(
      "unit-testing-mcq2",
      "In TDD, what is the correct order of the Red-Green-Refactor cycle?",
      [
        "Write code then write test then refactor",
        "Write a failing test then write code to pass then refactor",
        "Write test then refactor then write code to pass",
        "Refactor existing code then write test then verify",
      ],
      "Write a failing test then write code to pass then refactor",
      "TDD: (1) Red — write a test for behavior that does not exist yet; it must fail to prove the test is valid. (2) Green — write the minimal code to make the test pass. (3) Refactor — clean up both production and test code while keeping all tests green. Repeat for the next behavior."
    ),
    coding(
      "unit-testing-coding1",
      "Write a complete unit test for 'DiscountService.calculateDiscount(double price, String customerType)' which gives PREMIUM customers 20% off, REGULAR customers 5% off, and no discount otherwise. Mock nothing — this is a pure function. Cover happy paths and edge cases.",
      `import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.junit.jupiter.api.Assertions.*;

class DiscountServiceTest {
    private final DiscountService service = new DiscountService();

    // TODO: parameterized test for PREMIUM, REGULAR, UNKNOWN customer types
    // TODO: test for zero price
    // TODO: test for negative price (expect exception)
}`,
      `import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.junit.jupiter.api.Assertions.*;

class DiscountServiceTest {
    private final DiscountService service = new DiscountService();

    @ParameterizedTest(name = "{2}: price={0} type={1}")
    @CsvSource({
        "100.0, PREMIUM, 80.0",
        "100.0, REGULAR, 95.0",
        "100.0, UNKNOWN, 100.0",
        "200.0, PREMIUM, 160.0"
    })
    void shouldApplyCorrectDiscount(double price, String type, double expected) {
        assertEquals(expected, service.calculateDiscount(price, type), 0.001);
    }

    @Test
    void shouldReturnZeroForZeroPrice() {
        assertEquals(0.0, service.calculateDiscount(0.0, "PREMIUM"), 0.001);
    }

    @Test
    void shouldThrowWhenPriceIsNegative() {
        assertThrows(IllegalArgumentException.class,
            () -> service.calculateDiscount(-10.0, "REGULAR"));
    }
}`
    ),
  ],
};

const TOPIC_INTEGRATION_TESTING = {
  id: "integration-testing",
  title: "Integration Testing",
  section: "testing",
  prev: "unit-testing",
  next: "authentication",
  conceptSteps: [
    {
      title: "@SpringBootTest Slices",
      content:
        "Full `@SpringBootTest(webEnvironment = RANDOM_PORT)` starts the entire context on a random port — use `TestRestTemplate` or `WebTestClient` to make HTTP calls. **Test slices** load only a portion of the context: `@DataJpaTest` loads only JPA repositories with an in-memory H2 database — fast and isolated; `@WebMvcTest(UserController.class)` loads only the web layer (controller, filters, security) with a mocked service layer. Use `@MockBean` within slices to mock beans not loaded by the slice.",
    },
    {
      title: "Testcontainers — Real Databases in Tests",
      content:
        "**Testcontainers** runs real Docker containers during tests — use the actual database engine (MySQL, PostgreSQL, MongoDB) instead of H2 approximations. Annotate the test class with `@Testcontainers`, declare a `@Container` field: `static MySQLContainer<?> mysql = new MySQLContainer<>(\"mysql:8\")`. Spring Boot 3.1+ supports `@ServiceConnection` to auto-configure the DataSource from the container. Testcontainers ensures tests run against the same DB version as production.",
    },
    {
      title: "Test Data Management",
      content:
        "`@ActiveProfiles(\"test\")` activates the `test` profile, loading `application-test.properties` with H2 or Testcontainers URLs. `@Sql(\"/test-data.sql\")` executes a SQL script before the test. `@Sql(value=\"cleanup.sql\", executionPhase=AFTER_TEST_METHOD)` runs after. `@Transactional` on the test class rolls back all DB changes after each test — free cleanup. For Testcontainers tests, use `@DirtiesContext` sparingly (it restarts the context) or manage cleanup via `@AfterEach`.",
    },
  ],
  exercises: [
    mcq(
      "integration-testing-mcq1",
      "Which Spring Boot test slice loads only the JPA layer with an in-memory database?",
      ["@SpringBootTest", "@WebMvcTest", "@DataJpaTest", "@RestClientTest"],
      "@DataJpaTest",
      "@DataJpaTest configures an in-memory H2 database, scans for @Entity classes and Spring Data repositories, and applies JPA-related configuration. It does not load @Service or @Controller beans. This gives fast, focused tests for repository methods."
    ),
    mcq(
      "integration-testing-mcq2",
      "What is the main advantage of using Testcontainers over H2 in-memory database for integration tests?",
      [
        "Testcontainers tests run faster than H2 tests",
        "Tests run against the real database engine matching production, avoiding H2 dialect differences",
        "Testcontainers supports more SQL syntax than H2",
        "Testcontainers automatically generates test data",
      ],
      "Tests run against the real database engine matching production, avoiding H2 dialect differences",
      "H2's SQL dialect differs from MySQL/PostgreSQL in subtle ways (JSON functions, window functions, specific constraints). Bugs caused by these differences only appear in production. Testcontainers runs the actual database Docker image, making tests truly representative of the production environment."
    ),
    coding(
      "integration-testing-coding1",
      "Write a @WebMvcTest integration test for 'UserController.GET /users/{id}' that: mocks UserService with @MockBean, verifies a 200 response with JSON body for a valid ID, and a 404 for an unknown ID.",
      `import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
// TODO: other imports

@WebMvcTest(UserController.class)
class UserControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserService userService;

    @Test
    void shouldReturn200WhenUserFound() throws Exception {
        // TODO: stub userService.getUserById(1L) to return a user
        // TODO: perform GET /users/1 and verify 200, jsonPath name
    }

    @Test
    void shouldReturn404WhenUserNotFound() throws Exception {
        // TODO: stub to throw ResourceNotFoundException
        // TODO: perform GET /users/99 and verify 404
    }
}`,
      `import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(UserController.class)
class UserControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserService userService;

    @Test
    void shouldReturn200WhenUserFound() throws Exception {
        User user = new User(1L, "Alice");
        when(userService.getUserById(1L)).thenReturn(user);

        mockMvc.perform(get("/users/1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.name").value("Alice"));
    }

    @Test
    void shouldReturn404WhenUserNotFound() throws Exception {
        when(userService.getUserById(99L))
            .thenThrow(new ResourceNotFoundException("User not found"));

        mockMvc.perform(get("/users/99"))
            .andExpect(status().isNotFound());
    }
}`
    ),
  ],
};

// ─── EXPORT ──────────────────────────────────────────────────────────────────

export const ADV_JAVA_PART7 = {
  "java-advanced::maven::maven-intro":           TOPIC_MAVEN_INTRO,
  "java-advanced::maven::maven-lifecycle":       TOPIC_MAVEN_LIFECYCLE,
  "java-advanced::maven::pom-xml":               TOPIC_POM_XML,
  "java-advanced::maven::maven-deps":            TOPIC_MAVEN_DEPS,
  "java-advanced::maven::maven-plugins":         TOPIC_MAVEN_PLUGINS,
  "java-advanced::maven::build-mgmt":            TOPIC_BUILD_MGMT,
  "java-advanced::logging::log4j":               TOPIC_LOG4J,
  "java-advanced::logging::slf4j":               TOPIC_SLF4J,
  "java-advanced::logging::logging-levels":      TOPIC_LOGGING_LEVELS,
  "java-advanced::logging::logging-config":      TOPIC_LOGGING_CONFIG,
  "java-advanced::testing::junit":               TOPIC_JUNIT,
  "java-advanced::testing::test-cases":          TOPIC_TEST_CASES,
  "java-advanced::testing::assertions":          TOPIC_ASSERTIONS,
  "java-advanced::testing::mockito":             TOPIC_MOCKITO,
  "java-advanced::testing::unit-testing":        TOPIC_UNIT_TESTING,
  "java-advanced::testing::integration-testing": TOPIC_INTEGRATION_TESTING,
};
