// topicsAdvancedJava_part1.js — Advanced Java: Advanced JDBC
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 1. JDBC Architecture
// ─────────────────────────────────────────────
const TOPIC_JDBC_ARCH = {
  id: "jdbc-arch",
  title: "JDBC Architecture",
  courseId: "java-advanced",
  section: "adv-jdbc",
  prev: null,
  next: "driver-types",

  introduction:
    "JDBC (Java Database Connectivity) is the standard Java API for connecting to relational databases. " +
    "It defines a four-layer architecture that abstracts the database vendor differences behind a uniform " +
    "set of interfaces, letting Java code talk to MySQL, PostgreSQL, Oracle, H2, and many others with " +
    "virtually identical application-level code. Understanding the architecture clarifies which classes " +
    "to use, how connections are obtained, and where vendor-specific behaviour lives.",

  realWorldAnalogy: {
    title: "Universal Power Adapter",
    body:
      "Imagine travelling with a universal power adapter. Your device (Java application) always plugs " +
      "into the same adapter interface (JDBC API). The adapter itself figures out which country's socket " +
      "(database driver) to use, and ultimately delivers power from the wall outlet (the actual database). " +
      "You never rewire your device — you just carry the adapter.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "The Four Layers",
      explanation:
        "JDBC stacks four layers between your code and the database. " +
        "(1) Java Application — your business logic that calls JDBC interfaces. " +
        "(2) JDBC API (java.sql.*) — interfaces such as Connection, Statement, PreparedStatement, " +
        "CallableStatement, ResultSet, and DataSource, plus the SQLException hierarchy. " +
        "(3) DriverManager / DataSource — the broker that locates the correct registered driver " +
        "and hands back a Connection. " +
        "(4) JDBC Driver — the vendor-supplied implementation (e.g. MySQL Connector/J) that " +
        "translates JDBC calls into the database wire protocol.",
      code:
        "// Layer 3 — key classes in java.sql\n" +
        "// Connection      — represents one DB session\n" +
        "// Statement       — executes static SQL\n" +
        "// PreparedStatement — precompiled parameterised SQL\n" +
        "// CallableStatement — calls stored procedures\n" +
        "// ResultSet        — cursor over query results\n" +
        "// SQLException     — base checked exception\n" +
        "// DataSource       — preferred connection source (pooling)\n\n" +
        "// Common JDBC URL formats\n" +
        "String mysqlUrl      = \"jdbc:mysql://localhost:3306/mydb\";\n" +
        "String postgresUrl   = \"jdbc:postgresql://localhost/mydb\";\n" +
        "String h2InMemoryUrl = \"jdbc:h2:mem:testdb\";",
    },
    {
      step: 2,
      title: "DriverManager vs DataSource",
      explanation:
        "DriverManager is the original, simpler API: you call DriverManager.getConnection(url, user, pass) " +
        "and it scans registered drivers to find one that accepts the URL. It creates a brand-new " +
        "physical connection every time — fine for scripts and tests, but too slow for production. " +
        "DataSource is the modern alternative (javax.sql.DataSource). Connection-pool libraries " +
        "(HikariCP, Apache DBCP, c3p0) implement DataSource, so getConnection() returns a " +
        "pooled connection in microseconds instead of ~100 ms.",
      code:
        "import java.sql.*;\n\n" +
        "// --- DriverManager approach (creates new connection each call) ---\n" +
        "String url  = \"jdbc:mysql://localhost:3306/mydb\";\n" +
        "String user = \"root\";\n" +
        "String pass = \"secret\";\n\n" +
        "try (Connection con = DriverManager.getConnection(url, user, pass)) {\n" +
        "    System.out.println(\"Connected via DriverManager: \" + con.getMetaData().getURL());\n" +
        "} catch (SQLException e) {\n" +
        "    e.printStackTrace();\n" +
        "}\n\n" +
        "// --- DataSource approach (returns pooled connection) ---\n" +
        "// (HikariCP setup shown in the Connection Pooling topic)\n" +
        "// DataSource ds = buildHikariDataSource();\n" +
        "// try (Connection con = ds.getConnection()) { ... }",
    },
    {
      step: 3,
      title: "Core java.sql Interfaces in Practice",
      explanation:
        "A typical JDBC workflow: obtain a Connection, create a Statement or PreparedStatement, " +
        "execute SQL, iterate the ResultSet, and close all resources (best done with try-with-resources). " +
        "SQLException is a checked exception — always handle or propagate it. " +
        "ResultSet rows start before row 1; call next() to advance.",
      code:
        "import java.sql.*;\n\n" +
        "String url = \"jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1\";\n\n" +
        "try (Connection con = DriverManager.getConnection(url, \"sa\", \"\");\n" +
        "     Statement  stmt = con.createStatement()) {\n\n" +
        "    // DDL\n" +
        "    stmt.execute(\"CREATE TABLE IF NOT EXISTS employee \" +\n" +
        "                 \"(id INT PRIMARY KEY, name VARCHAR(50), salary DOUBLE)\");\n\n" +
        "    // DML\n" +
        "    stmt.executeUpdate(\"INSERT INTO employee VALUES (1, 'Alice', 75000)\");\n\n" +
        "    // Query\n" +
        "    try (ResultSet rs = stmt.executeQuery(\"SELECT * FROM employee\")) {\n" +
        "        while (rs.next()) {\n" +
        "            System.out.printf(\"id=%d  name=%s  salary=%.2f%n\",\n" +
        "                rs.getInt(\"id\"), rs.getString(\"name\"), rs.getDouble(\"salary\"));\n" +
        "        }\n" +
        "    }\n" +
        "} catch (SQLException e) {\n" +
        "    System.err.println(\"SQL state: \" + e.getSQLState());\n" +
        "    e.printStackTrace();\n" +
        "}",
    },
  ],

  keyTakeaways: [
    "JDBC has four layers: Java App → JDBC API (java.sql.*) → DriverManager/DataSource → JDBC Driver → DB.",
    "Core interfaces: Connection, Statement, PreparedStatement, CallableStatement, ResultSet, DataSource.",
    "URL format: jdbc:<subprotocol>://<host>:<port>/<database> — each vendor has its own subprotocol.",
    "Prefer DataSource over DriverManager in production; DataSource supports connection pooling.",
    "Always use try-with-resources to close Connection, Statement, and ResultSet and avoid leaks.",
  ],

  practiceQuestions: [
    mcq(
      "jdbc-arch-q1",
      "Which layer in the JDBC architecture is responsible for translating JDBC calls into the database wire protocol?",
      [
        "A. Java Application layer",
        "B. JDBC API (java.sql.*) layer",
        "C. DriverManager layer",
        "D. JDBC Driver layer",
      ],
      "D",
      "The JDBC Driver (e.g., MySQL Connector/J) is the vendor-supplied component that translates " +
        "standard JDBC interface calls into the specific network protocol understood by the target database."
    ),
    mcq(
      "jdbc-arch-q2",
      "Which of the following JDBC URL formats is correct for connecting to a MySQL database named 'school' on localhost?",
      [
        "A. jdbc:mysql:localhost:3306/school",
        "B. jdbc:mysql://localhost:3306/school",
        "C. mysql://localhost:3306/school",
        "D. jdbc://mysql/localhost:3306/school",
      ],
      "B",
      "JDBC URLs follow the pattern jdbc:<subprotocol>://<host>:<port>/<database>. " +
        "For MySQL the subprotocol is 'mysql', so the correct form is jdbc:mysql://localhost:3306/school."
    ),
    coding(
      "jdbc-arch-q3",
      "Write a Java method `listTables(Connection con)` that uses DatabaseMetaData to print the name " +
        "of every TABLE (type = 'TABLE') in the connected database.",
      "import java.sql.*;\n\n" +
        "public class JdbcArchExercise {\n" +
        "    public static void listTables(Connection con) throws SQLException {\n" +
        "        // TODO: obtain DatabaseMetaData and iterate table names\n" +
        "    }\n" +
        "}",
      "import java.sql.*;\n\n" +
        "public class JdbcArchExercise {\n" +
        "    public static void listTables(Connection con) throws SQLException {\n" +
        "        DatabaseMetaData meta = con.getMetaData();\n" +
        "        // catalog=null, schemaPattern=null, tableNamePattern=null, types=[\"TABLE\"]\n" +
        "        try (ResultSet rs = meta.getTables(null, null, \"%\", new String[]{\"TABLE\"})) {\n" +
        "            System.out.println(\"Tables in database:\");\n" +
        "            while (rs.next()) {\n" +
        "                System.out.println(\"  \" + rs.getString(\"TABLE_NAME\"));\n" +
        "            }\n" +
        "        }\n" +
        "    }\n" +
        "}"
    ),
  ],
};

// ─────────────────────────────────────────────
// 2. Driver Types
// ─────────────────────────────────────────────
const TOPIC_DRIVER_TYPES = {
  id: "driver-types",
  title: "Driver Types",
  courseId: "java-advanced",
  section: "adv-jdbc",
  prev: "jdbc-arch",
  next: "connection-pooling",

  introduction:
    "JDBC drivers come in four distinct types that differ in how deeply they integrate with the " +
    "native database libraries and network protocols. Understanding these types helps you choose " +
    "the right driver, diagnose classpath issues, and appreciate why Type 4 (pure Java / thin) " +
    "drivers became the industry standard for modern applications.",

  realWorldAnalogy: {
    title: "Translator Tiers",
    body:
      "Imagine hiring a human translator: Type 1 uses a generic phrasebook that relies on an external " +
      "interpreter (ODBC). Type 2 is bilingual but still needs a printed dictionary installed locally " +
      "(native library). Type 3 speaks through a remote language bureau over the phone (middleware). " +
      "Type 4 is a fully fluent native speaker — no aids required, communicates directly and efficiently.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "Type 1 and Type 2 — Legacy Drivers",
      explanation:
        "Type 1 (JDBC-ODBC Bridge): Bridges JDBC calls to ODBC calls via the sun.jdbc.odbc package. " +
        "Requires an ODBC driver installed on every client machine. Removed from the JDK in Java 8. " +
        "Never use in new code.\n\n" +
        "Type 2 (Native-API Partially Java): Converts JDBC calls into database-specific native API calls. " +
        "The driver includes platform-specific compiled code (C/C++ library) that must be installed " +
        "alongside the JVM. Examples: Oracle OCI driver, older IBM DB2 driver. Faster than Type 1 but " +
        "not fully portable — the native library must match the OS and database version.",
      code:
        "// Type 1 — JDBC-ODBC Bridge (Java 7 and earlier only, now OBSOLETE)\n" +
        "// Class.forName(\"sun.jdbc.odbc.JdbcOdbcDriver\"); // removed in Java 8\n" +
        "// Connection con = DriverManager.getConnection(\"jdbc:odbc:myDSN\", user, pass);\n\n" +
        "// Type 2 — Native-API (requires native lib on client machine)\n" +
        "// Class.forName(\"oracle.jdbc.OracleDriver\");     // OCI variant\n" +
        "// Connection con = DriverManager.getConnection(\n" +
        "//     \"jdbc:oracle:oci:@myhost:1521:orcl\", user, pass);",
    },
    {
      step: 2,
      title: "Type 3 — Network Protocol Driver",
      explanation:
        "Type 3 drivers are pure Java on the client side. Instead of talking directly to the database, " +
        "they send JDBC calls to a middleware server (application server or proxy) using a vendor-defined " +
        "protocol. The middleware then translates to the actual database protocol. " +
        "Advantages: the client JAR is database-agnostic; the middleware can serve multiple databases. " +
        "Disadvantages: extra network hop, additional infrastructure to maintain. " +
        "Rarely used today — replaced by Type 4 drivers combined with server-side connection pools.",
      code:
        "// Type 3 — Network Protocol (pure Java, goes through middleware)\n" +
        "// The URL points to the middleware server, not directly to the DB\n" +
        "// Class.forName(\"com.middleware.jdbc.Driver\");\n" +
        "// Connection con = DriverManager.getConnection(\n" +
        "//     \"jdbc:middleware://appserver:8080/mydb\", user, pass);\n\n" +
        "// The middleware (running on appserver:8080) forwards to the real DB\n" +
        "// Client JAR has no native code — fully portable across OSes",
    },
    {
      step: 3,
      title: "Type 4 — Pure Java (Thin) Driver — Industry Standard",
      explanation:
        "Type 4 drivers implement the JDBC interfaces entirely in Java and communicate directly with " +
        "the database using its native network protocol (e.g., MySQL Protocol, PostgreSQL Frontend/Backend " +
        "Protocol). No native libraries, no middleware. Add the JAR to the classpath and you're done.\n\n" +
        "Since Java 6, drivers register themselves via the Service Provider Interface (SPI) — the " +
        "java.sql.Driver file in META-INF/services. DriverManager loads them automatically; " +
        "Class.forName() is only needed for legacy environments.\n\n" +
        "Common Type 4 drivers: MySQL Connector/J, PostgreSQL JDBC Driver (pgjdbc), H2, MariaDB Connector/J.",
      code:
        "// --- Maven dependency for MySQL Connector/J (Type 4) ---\n" +
        "// <dependency>\n" +
        "//   <groupId>com.mysql</groupId>\n" +
        "//   <artifactId>mysql-connector-j</artifactId>\n" +
        "//   <version>8.3.0</version>\n" +
        "// </dependency>\n\n" +
        "import java.sql.*;\n\n" +
        "public class Type4Demo {\n" +
        "    public static void main(String[] args) throws SQLException {\n" +
        "        // SPI auto-registration: no Class.forName() needed (Java 6+)\n" +
        "        String url = \"jdbc:mysql://localhost:3306/school\" +\n" +
        "                     \"?useSSL=false&serverTimezone=UTC\";\n\n" +
        "        try (Connection con = DriverManager.getConnection(url, \"root\", \"pass\")) {\n" +
        "            System.out.println(\"Driver: \" +\n" +
        "                con.getMetaData().getDriverName());    // MySQL Connector/J\n" +
        "            System.out.println(\"Driver version: \" +\n" +
        "                con.getMetaData().getDriverVersion());\n" +
        "        }\n" +
        "    }\n" +
        "\n" +
        "    // Legacy explicit registration (still works, rarely needed)\n" +
        "    static void legacyLoad() throws ClassNotFoundException {\n" +
        "        Class.forName(\"com.mysql.cj.jdbc.Driver\"); // triggers static initialiser\n" +
        "    }\n" +
        "}",
    },
  ],

  keyTakeaways: [
    "Type 1 (JDBC-ODBC Bridge) is obsolete and was removed in Java 8 — never use it.",
    "Type 2 (Native-API) requires platform-specific native libraries; useful only for legacy enterprise databases.",
    "Type 3 (Network Protocol) is pure Java but needs middleware; largely superseded by Type 4 + connection pools.",
    "Type 4 (Pure Java / Thin) is the industry standard: just add the JAR, no native code or middleware required.",
    "Since Java 6, drivers self-register via SPI (META-INF/services/java.sql.Driver); Class.forName() is legacy.",
  ],

  practiceQuestions: [
    mcq(
      "driver-types-q1",
      "Which JDBC driver type communicates directly with the database using the database's own network protocol and requires no native libraries?",
      [
        "A. Type 1 — JDBC-ODBC Bridge",
        "B. Type 2 — Native-API",
        "C. Type 3 — Network Protocol",
        "D. Type 4 — Pure Java (Thin)",
      ],
      "D",
      "Type 4 (Pure Java / Thin) drivers implement the complete JDBC interface in Java and speak the " +
        "database's native network protocol directly. They require only a JAR on the classpath — " +
        "no native shared libraries and no middleware server."
    ),
    mcq(
      "driver-types-q2",
      "Which mechanism, introduced in Java 6, allows JDBC drivers to register themselves automatically without requiring Class.forName()?",
      [
        "A. Reflection API",
        "B. Service Provider Interface (SPI)",
        "C. Java Naming and Directory Interface (JNDI)",
        "D. DriverManager.registerDriver()",
      ],
      "B",
      "Java 6 introduced the Service Provider Interface (SPI). A driver JAR includes a " +
        "META-INF/services/java.sql.Driver file listing its driver class. DriverManager reads this " +
        "file during initialisation and registers all listed drivers automatically."
    ),
    coding(
      "driver-types-q3",
      "Write a utility method `printDriverInfo()` that iterates all drivers registered with DriverManager " +
        "and prints each driver's class name and its JDBC version (major.minor).",
      "import java.sql.*;\nimport java.util.Enumeration;\n\n" +
        "public class DriverTypeExercise {\n" +
        "    public static void printDriverInfo() {\n" +
        "        // TODO: iterate DriverManager.getDrivers() and print info\n" +
        "    }\n" +
        "}",
      "import java.sql.*;\nimport java.util.Enumeration;\n\n" +
        "public class DriverTypeExercise {\n" +
        "    public static void printDriverInfo() {\n" +
        "        Enumeration<Driver> drivers = DriverManager.getDrivers();\n" +
        "        if (!drivers.hasMoreElements()) {\n" +
        "            System.out.println(\"No drivers registered.\");\n" +
        "            return;\n" +
        "        }\n" +
        "        while (drivers.hasMoreElements()) {\n" +
        "            Driver d = drivers.nextElement();\n" +
        "            System.out.printf(\"Driver: %-45s  JDBC version: %d.%d%n\",\n" +
        "                d.getClass().getName(),\n" +
        "                d.getMajorVersion(),\n" +
        "                d.getMinorVersion());\n" +
        "        }\n" +
        "    }\n" +
        "}"
    ),
  ],
};

// ─────────────────────────────────────────────
// 3. Connection Pooling
// ─────────────────────────────────────────────
const TOPIC_CONNECTION_POOLING = {
  id: "connection-pooling",
  title: "Connection Pooling",
  courseId: "java-advanced",
  section: "adv-jdbc",
  prev: "driver-types",
  next: "prepared-stmt",

  introduction:
    "Creating a database connection is expensive: the JVM must perform a TCP handshake, authenticate, " +
    "allocate server-side memory, and set up a session — a process that typically takes 50–150 ms. " +
    "In a web application handling hundreds of requests per second, creating a fresh connection per " +
    "request would be catastrophically slow. Connection pooling solves this by pre-creating a set " +
    "of connections at startup, keeping them alive, and lending them to threads on demand. " +
    "HikariCP is currently the fastest and most widely used pool in the Java ecosystem.",

  realWorldAnalogy: {
    title: "Shared Company Car Fleet",
    body:
      "Rather than buying a new car for every employee trip (expensive, slow), a company maintains a " +
      "fleet of cars in a car park. An employee walks in, takes a key from the board, drives, and " +
      "returns the key. If all keys are taken, new arrivals wait briefly. The cars are already fuelled " +
      "and serviced — no startup cost per trip. Connection pooling works the same way: connections " +
      "sit in the 'car park' (pool), ready for immediate use.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "Why Pooling Matters — Cost of Connection Creation",
      explanation:
        "A single DriverManager.getConnection() call involves:\n" +
        "  1. TCP three-way handshake to the database host.\n" +
        "  2. TLS/SSL negotiation (if enabled).\n" +
        "  3. Authentication (username/password exchange).\n" +
        "  4. Server-side session allocation (memory, process/thread, locks).\n" +
        "Total latency: 50–150 ms on a local network, 200–500 ms across a datacenter.\n\n" +
        "A pool pre-creates N connections at startup. getConnection() from a pool returns in < 1 ms. " +
        "Connections are logically 'closed' (returned to the pool) — physically they stay open.",
      code:
        "// Without pooling — new physical connection each request (~100 ms each)\n" +
        "// For 100 req/sec this adds 10 seconds of pure connection overhead per second!\n" +
        "Connection con = DriverManager.getConnection(url, user, pass); // ~100 ms\n" +
        "// ... use connection ...\n" +
        "con.close(); // physically closes the TCP connection\n\n" +
        "// With pooling — borrow from pool (< 1 ms)\n" +
        "Connection con = dataSource.getConnection(); // borrow from pool\n" +
        "// ... use connection ...\n" +
        "con.close(); // returns to pool, does NOT close the TCP connection",
    },
    {
      step: 2,
      title: "HikariCP — Configuration Reference",
      explanation:
        "HikariCP is the default pool in Spring Boot and is consistently the fastest in benchmarks. " +
        "Key configuration properties:\n\n" +
        "  maximumPoolSize   — max connections (default 10). Set to: (core_count * 2) + effective_spindle_count.\n" +
        "  minimumIdle       — min idle connections kept ready (default = maximumPoolSize).\n" +
        "  connectionTimeout — ms to wait for a free connection before throwing (default 30 000 ms).\n" +
        "  idleTimeout       — ms an idle connection can sit before being evicted (default 600 000 ms).\n" +
        "  maxLifetime       — max ms a connection lives regardless of activity (default 1 800 000 ms). " +
        "Must be less than the database's wait_timeout.\n" +
        "  connectionTestQuery — SQL to validate connections (HikariCP uses isValid() when not set).",
      code:
        "// Maven dependency\n" +
        "// <dependency>\n" +
        "//   <groupId>com.zaxxer</groupId>\n" +
        "//   <artifactId>HikariCP</artifactId>\n" +
        "//   <version>5.1.0</version>\n" +
        "// </dependency>\n\n" +
        "import com.zaxxer.hikari.HikariConfig;\n" +
        "import com.zaxxer.hikari.HikariDataSource;\n" +
        "import javax.sql.DataSource;\n\n" +
        "public class PoolConfig {\n" +
        "    public static DataSource buildPool() {\n" +
        "        HikariConfig cfg = new HikariConfig();\n" +
        "        cfg.setJdbcUrl(\"jdbc:mysql://localhost:3306/school?serverTimezone=UTC\");\n" +
        "        cfg.setUsername(\"root\");\n" +
        "        cfg.setPassword(\"secret\");\n" +
        "        cfg.setMaximumPoolSize(10);          // max open connections\n" +
        "        cfg.setMinimumIdle(2);               // min idle connections\n" +
        "        cfg.setConnectionTimeout(30_000);    // 30 s wait for free connection\n" +
        "        cfg.setIdleTimeout(600_000);         // 10 min idle before eviction\n" +
        "        cfg.setMaxLifetime(1_800_000);       // 30 min max connection age\n" +
        "        cfg.setPoolName(\"SchoolPool\");\n" +
        "        return new HikariDataSource(cfg);\n" +
        "    }\n" +
        "}",
    },
    {
      step: 3,
      title: "Using the Pool — DataSource in Practice",
      explanation:
        "Once the DataSource is built (typically once at application startup as a singleton), " +
        "every database interaction borrows a connection with dataSource.getConnection(), uses it, " +
        "and closes it (which returns it to the pool). Try-with-resources ensures the connection is " +
        "always returned even when exceptions occur. Never hold a pooled connection across method " +
        "boundaries or store it in an instance field — doing so starves the pool.",
      code:
        "import javax.sql.DataSource;\nimport java.sql.*;\n\n" +
        "public class StudentRepository {\n" +
        "    private final DataSource ds;\n\n" +
        "    public StudentRepository(DataSource ds) {\n" +
        "        this.ds = ds;\n" +
        "    }\n\n" +
        "    public void insertStudent(int id, String name) throws SQLException {\n" +
        "        String sql = \"INSERT INTO student (id, name) VALUES (?, ?)\";\n" +
        "        // try-with-resources: connection automatically returned to pool\n" +
        "        try (Connection con = ds.getConnection();\n" +
        "             PreparedStatement ps = con.prepareStatement(sql)) {\n" +
        "            ps.setInt(1, id);\n" +
        "            ps.setString(2, name);\n" +
        "            ps.executeUpdate();\n" +
        "            System.out.println(\"Inserted student \" + id);\n" +
        "        }\n" +
        "    }\n\n" +
        "    public int countStudents() throws SQLException {\n" +
        "        try (Connection con = ds.getConnection();\n" +
        "             Statement st = con.createStatement();\n" +
        "             ResultSet rs = st.executeQuery(\"SELECT COUNT(*) FROM student\")) {\n" +
        "            return rs.next() ? rs.getInt(1) : 0;\n" +
        "        }\n" +
        "    }\n" +
        "}",
    },
  ],

  keyTakeaways: [
    "Connection creation costs 50–150 ms (TCP + auth + session); pooling reduces this to < 1 ms per borrow.",
    "Popular pools: HikariCP (fastest, Spring Boot default), Apache DBCP2, c3p0.",
    "Critical HikariCP settings: maximumPoolSize, minimumIdle, connectionTimeout, idleTimeout, maxLifetime.",
    "Always obtain connections through DataSource.getConnection() and close them with try-with-resources.",
    "Never store a pooled connection in a long-lived field; always borrow, use, and return in one scope.",
  ],

  practiceQuestions: [
    mcq(
      "connection-pooling-q1",
      "What happens when you call close() on a connection obtained from a HikariCP pool?",
      [
        "A. The TCP socket to the database is immediately closed.",
        "B. The connection is returned to the pool for reuse.",
        "C. The connection is marked invalid and a new one is created.",
        "D. An exception is thrown because pooled connections cannot be closed.",
      ],
      "B",
      "Pooled connections wrap the real physical connection. Calling close() on a pooled " +
        "connection does not close the underlying TCP socket — it simply marks the logical " +
        "connection as available and returns it to the pool for the next borrower."
    ),
    mcq(
      "connection-pooling-q2",
      "Which HikariCP property controls the maximum time (in ms) a caller will wait for a connection from the pool before an exception is thrown?",
      [
        "A. maxLifetime",
        "B. idleTimeout",
        "C. connectionTimeout",
        "D. minimumIdle",
      ],
      "C",
      "connectionTimeout (default 30 000 ms) is the maximum number of milliseconds that " +
        "HikariCP will wait for a connection to become available from the pool before throwing " +
        "a SQLException. maxLifetime limits a connection's total age; idleTimeout limits idle time."
    ),
    coding(
      "connection-pooling-q3",
      "Create a method `buildH2Pool()` that returns a HikariCP DataSource configured for an " +
        "in-memory H2 database (URL: jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1, user: sa, password: empty), " +
        "with a pool size of 5 and a connection timeout of 10 seconds.",
      "import com.zaxxer.hikari.HikariConfig;\nimport com.zaxxer.hikari.HikariDataSource;\nimport javax.sql.DataSource;\n\n" +
        "public class PoolExercise {\n" +
        "    public static DataSource buildH2Pool() {\n" +
        "        // TODO: configure and return HikariDataSource\n" +
        "        return null;\n" +
        "    }\n" +
        "}",
      "import com.zaxxer.hikari.HikariConfig;\nimport com.zaxxer.hikari.HikariDataSource;\nimport javax.sql.DataSource;\n\n" +
        "public class PoolExercise {\n" +
        "    public static DataSource buildH2Pool() {\n" +
        "        HikariConfig cfg = new HikariConfig();\n" +
        "        cfg.setJdbcUrl(\"jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1\");\n" +
        "        cfg.setUsername(\"sa\");\n" +
        "        cfg.setPassword(\"\");\n" +
        "        cfg.setMaximumPoolSize(5);\n" +
        "        cfg.setConnectionTimeout(10_000); // 10 seconds\n" +
        "        return new HikariDataSource(cfg);\n" +
        "    }\n" +
        "}"
    ),
  ],
};

// ─────────────────────────────────────────────
// 4. PreparedStatement
// ─────────────────────────────────────────────
const TOPIC_PREPARED_STMT = {
  id: "prepared-stmt",
  title: "PreparedStatement",
  courseId: "java-advanced",
  section: "adv-jdbc",
  prev: "connection-pooling",
  next: "callable-stmt",

  introduction:
    "PreparedStatement is a precompiled SQL template with placeholder parameters (?). The database " +
    "parses and optimises the statement once; subsequent executions reuse the compiled plan, making " +
    "repeated inserts or queries significantly faster than plain Statement. More critically, " +
    "PreparedStatement is the primary defence against SQL injection attacks — parameters are always " +
    "treated as data, never as executable SQL.",

  realWorldAnalogy: {
    title: "Form Letter vs. Hand-Written Letter",
    body:
      "A company that sends thousands of invoices uses a pre-printed form with blank fields. " +
      "The structure is reviewed once (precompiled). Staff only fill in the blanks (bind parameters) " +
      "for each customer. This is faster than composing each letter from scratch and safer — " +
      "a rogue customer cannot alter the invoice format just by writing unusual characters in their name.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "SQL Injection — Why Statement is Dangerous",
      explanation:
        "When you concatenate user input into a SQL string (Statement), a malicious user can inject " +
        "SQL. For example, entering ' OR '1'='1 as a username turns 'SELECT * FROM user WHERE name='' " +
        "into a query that returns all rows. PreparedStatement eliminates this: the driver sends " +
        "the SQL template and parameter values separately — the database never interprets parameter " +
        "values as SQL syntax.",
      code:
        "// VULNERABLE — never do this\n" +
        "String userInput = \"' OR '1'='1\";\n" +
        "String sql = \"SELECT * FROM users WHERE username = '\" + userInput + \"'\";\n" +
        "// Resulting SQL:  SELECT * FROM users WHERE username = '' OR '1'='1'\n" +
        "// Returns ALL rows — attacker bypasses authentication!\n" +
        "ResultSet rs = stmt.executeQuery(sql); // Statement\n\n" +
        "// SAFE — PreparedStatement\n" +
        "PreparedStatement ps = con.prepareStatement(\n" +
        "    \"SELECT * FROM users WHERE username = ?\");\n" +
        "ps.setString(1, userInput);  // treated as literal data, not SQL\n" +
        "ResultSet rs2 = ps.executeQuery();\n" +
        "// The driver sends: SELECT * FROM users WHERE username = ?  + param[\"' OR '1'='1\"]\n" +
        "// Database: finds no user named exactly  ' OR '1'='1  — safe",
    },
    {
      step: 2,
      title: "Setter Methods and Parameter Binding",
      explanation:
        "Parameters are indexed starting at 1. Use typed setters to bind values:\n" +
        "  setString(i, val)   — VARCHAR / CHAR\n" +
        "  setInt(i, val)      — INT / INTEGER\n" +
        "  setDouble(i, val)   — DOUBLE / FLOAT\n" +
        "  setLong(i, val)     — BIGINT\n" +
        "  setBigDecimal(i, v) — DECIMAL / NUMERIC (for money)\n" +
        "  setDate(i, val)     — java.sql.Date\n" +
        "  setTimestamp(i, v)  — java.sql.Timestamp\n" +
        "  setNull(i, Types.X) — explicit NULL\n" +
        "  setObject(i, val)   — let the driver infer the type\n\n" +
        "After executing, call getGeneratedKeys() to retrieve auto-generated primary keys.",
      code:
        "import java.sql.*;\n\n" +
        "public class PreparedStmtDemo {\n" +
        "    // INSERT with getGeneratedKeys()\n" +
        "    public static int insertProduct(\n" +
        "            Connection con, String name, double price, int qty)\n" +
        "            throws SQLException {\n\n" +
        "        String sql = \"INSERT INTO product (name, price, qty) VALUES (?, ?, ?)\";\n" +
        "        try (PreparedStatement ps = con.prepareStatement(\n" +
        "                sql, Statement.RETURN_GENERATED_KEYS)) {\n\n" +
        "            ps.setString(1, name);\n" +
        "            ps.setDouble(2, price);\n" +
        "            ps.setInt(3, qty);\n" +
        "            ps.executeUpdate();\n\n" +
        "            try (ResultSet keys = ps.getGeneratedKeys()) {\n" +
        "                if (keys.next()) return keys.getInt(1);\n" +
        "            }\n" +
        "        }\n" +
        "        return -1;\n" +
        "    }\n" +
        "}",
    },
    {
      step: 3,
      title: "SELECT with PreparedStatement and Resource Management",
      explanation:
        "For queries, call executeQuery() and iterate the ResultSet. Because PreparedStatement is " +
        "precompiled, running the same query with different parameters (e.g., a search loop) is " +
        "faster than using Statement — the database reuses the query plan. " +
        "Always close PreparedStatement (and ResultSet) with try-with-resources.",
      code:
        "import java.sql.*;\nimport java.util.ArrayList;\nimport java.util.List;\n\n" +
        "public class ProductSearch {\n" +
        "    private final Connection con;\n\n" +
        "    public ProductSearch(Connection con) { this.con = con; }\n\n" +
        "    // SELECT: find products below a given price\n" +
        "    public List<String> findCheaperThan(double maxPrice) throws SQLException {\n" +
        "        List<String> names = new ArrayList<>();\n" +
        "        String sql = \"SELECT name FROM product WHERE price < ? ORDER BY price\";\n\n" +
        "        try (PreparedStatement ps = con.prepareStatement(sql)) {\n" +
        "            ps.setDouble(1, maxPrice);\n\n" +
        "            try (ResultSet rs = ps.executeQuery()) {\n" +
        "                while (rs.next()) {\n" +
        "                    names.add(rs.getString(\"name\"));\n" +
        "                }\n" +
        "            }\n" +
        "        }\n" +
        "        return names;\n" +
        "    }\n\n" +
        "    // UPDATE: apply discount to a category\n" +
        "    public int applyDiscount(String category, double discount) throws SQLException {\n" +
        "        String sql = \"UPDATE product SET price = price * ? WHERE category = ?\";\n" +
        "        try (PreparedStatement ps = con.prepareStatement(sql)) {\n" +
        "            ps.setDouble(1, 1.0 - discount);\n" +
        "            ps.setString(2, category);\n" +
        "            return ps.executeUpdate(); // rows affected\n" +
        "        }\n" +
        "    }\n" +
        "}",
    },
  ],

  keyTakeaways: [
    "PreparedStatement sends SQL and data separately — the database never interprets parameter values as SQL, preventing injection.",
    "Use typed setters (setString, setInt, setDouble, setNull…) with 1-based parameter indices.",
    "Call Statement.RETURN_GENERATED_KEYS and getGeneratedKeys() to retrieve auto-incremented primary keys after INSERT.",
    "PreparedStatement is precompiled: repeated executions with different parameters reuse the optimised query plan.",
    "Always close PreparedStatement and ResultSet with try-with-resources to prevent connection/cursor leaks.",
  ],

  practiceQuestions: [
    mcq(
      "prepared-stmt-q1",
      "Why does PreparedStatement prevent SQL injection attacks?",
      [
        "A. It encrypts the SQL query before sending it to the database.",
        "B. It sends the SQL template and parameter values in separate protocol messages so values are never parsed as SQL.",
        "C. It validates parameter values against a whitelist before execution.",
        "D. It uses stored procedures internally for all queries.",
      ],
      "B",
      "PreparedStatement separates the SQL structure from the data. The SQL template (with ? placeholders) " +
        "is sent and compiled first. Parameters are then sent as typed values in a separate message. " +
        "The database engine never attempts to parse parameter values as SQL syntax."
    ),
    mcq(
      "prepared-stmt-q2",
      "Which method retrieves the auto-generated primary key after an INSERT executed with PreparedStatement?",
      [
        "A. ps.getLastInsertId()",
        "B. ps.getGeneratedKeys()",
        "C. con.getGeneratedKeys()",
        "D. ps.getResultSet()",
      ],
      "B",
      "When prepareStatement() is called with Statement.RETURN_GENERATED_KEYS as the second argument, " +
        "the driver captures auto-generated keys. After executeUpdate(), call ps.getGeneratedKeys() " +
        "to obtain a ResultSet containing those keys."
    ),
    coding(
      "prepared-stmt-q3",
      "Write a method `updateEmail(Connection con, int userId, String newEmail)` that uses PreparedStatement " +
        "to update the email column in a 'users' table for the given userId. Return the number of rows updated.",
      "import java.sql.*;\n\n" +
        "public class UserRepository {\n" +
        "    public static int updateEmail(Connection con, int userId, String newEmail)\n" +
        "            throws SQLException {\n" +
        "        // TODO: implement with PreparedStatement\n" +
        "        return 0;\n" +
        "    }\n" +
        "}",
      "import java.sql.*;\n\n" +
        "public class UserRepository {\n" +
        "    public static int updateEmail(Connection con, int userId, String newEmail)\n" +
        "            throws SQLException {\n" +
        "        String sql = \"UPDATE users SET email = ? WHERE id = ?\";\n" +
        "        try (PreparedStatement ps = con.prepareStatement(sql)) {\n" +
        "            ps.setString(1, newEmail);\n" +
        "            ps.setInt(2, userId);\n" +
        "            return ps.executeUpdate();\n" +
        "        }\n" +
        "    }\n" +
        "}"
    ),
  ],
};

// ─────────────────────────────────────────────
// 5. CallableStatement
// ─────────────────────────────────────────────
const TOPIC_CALLABLE_STMT = {
  id: "callable-stmt",
  title: "CallableStatement",
  courseId: "java-advanced",
  section: "adv-jdbc",
  prev: "prepared-stmt",
  next: "batch-processing",

  introduction:
    "CallableStatement is the JDBC interface for executing database stored procedures and functions. " +
    "Stored procedures live inside the database and can accept IN parameters (input), produce OUT " +
    "parameters (output), and use INOUT parameters (both). Using stored procedures centralises complex " +
    "business logic in the database, reduces network traffic, improves security (no dynamic SQL in " +
    "application code), and can give a performance advantage through pre-compilation inside the DB engine.",

  realWorldAnalogy: {
    title: "Calling a Bank's Automated Service",
    body:
      "When you call a bank's automated phone service to check your balance, you dial a fixed number " +
      "(the procedure name), provide your account number and PIN (IN parameters), and the system " +
      "announces your balance (OUT parameter). You don't know — or need to know — the internal " +
      "logic that computed it. CallableStatement works exactly the same way: you call a named " +
      "procedure, supply inputs, and receive outputs.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "Calling a Stored Procedure — Syntax and IN Parameters",
      explanation:
        "The JDBC escape syntax for calling a stored procedure is {call proc_name(?,?,?)}. " +
        "For a function that returns a value, use {? = call func_name(?)}. " +
        "IN parameters are bound with the familiar typed setters (setInt, setString, etc.), " +
        "exactly like PreparedStatement. The statement is created with con.prepareCall().",
      code:
        "import java.sql.*;\n\n" +
        "// Assume this stored procedure exists in MySQL:\n" +
        "// DELIMITER //\n" +
        "// CREATE PROCEDURE add_employee (IN emp_name VARCHAR(50), IN dept_id INT)\n" +
        "// BEGIN\n" +
        "//   INSERT INTO employee (name, dept_id) VALUES (emp_name, dept_id);\n" +
        "// END //\n" +
        "// DELIMITER ;\n\n" +
        "public class CallableDemo {\n" +
        "    public static void addEmployee(\n" +
        "            Connection con, String name, int deptId) throws SQLException {\n\n" +
        "        try (CallableStatement cs = con.prepareCall(\"{call add_employee(?,?)}\")) {\n" +
        "            cs.setString(1, name);   // IN param 1\n" +
        "            cs.setInt(2, deptId);    // IN param 2\n" +
        "            cs.execute();\n" +
        "            System.out.println(\"Employee '\" + name + \"' added.\");\n" +
        "        }\n" +
        "    }\n" +
        "}",
    },
    {
      step: 2,
      title: "OUT and INOUT Parameters",
      explanation:
        "OUT parameters require two steps: before execute(), register each OUT parameter with " +
        "registerOutParameter(index, Types.XXX). After execute(), retrieve the value using " +
        "the corresponding getter (getInt, getString, etc.).\n\n" +
        "INOUT parameters combine both: call the setter AND registerOutParameter for the same index. " +
        "After execute, read the updated value with the getter.\n\n" +
        "Types constants: Types.INTEGER, Types.VARCHAR, Types.DOUBLE, Types.BIGINT, etc.",
      code:
        "// Stored procedure with OUT parameter:\n" +
        "// CREATE PROCEDURE get_emp_count (IN dept_id INT, OUT emp_count INT)\n" +
        "// BEGIN\n" +
        "//   SELECT COUNT(*) INTO emp_count FROM employee WHERE dept_id = dept_id;\n" +
        "// END\n\n" +
        "public static int getEmployeeCount(\n" +
        "        Connection con, int deptId) throws SQLException {\n\n" +
        "    try (CallableStatement cs =\n" +
        "            con.prepareCall(\"{call get_emp_count(?, ?)}\")) {\n\n" +
        "        cs.setInt(1, deptId);                    // IN param\n" +
        "        cs.registerOutParameter(2, Types.INTEGER); // OUT param — must register BEFORE execute()\n\n" +
        "        cs.execute();\n\n" +
        "        int count = cs.getInt(2);               // retrieve OUT value AFTER execute()\n" +
        "        System.out.println(\"Employees in dept \" + deptId + \": \" + count);\n" +
        "        return count;\n" +
        "    }\n" +
        "}",
    },
    {
      step: 3,
      title: "Procedures Returning ResultSets",
      explanation:
        "A stored procedure can return one or more result sets (via SELECT statements inside the " +
        "procedure body). Call execute() and then retrieve results with getResultSet(). " +
        "If there are multiple result sets, use getMoreResults() to advance to the next one.\n\n" +
        "Named parameters are also supported (cs.setString(\"paramName\", value)) on some drivers, " +
        "but index-based binding is universally portable.",
      code:
        "// Procedure that returns a result set:\n" +
        "// CREATE PROCEDURE list_employees_by_dept (IN dept_id INT)\n" +
        "// BEGIN\n" +
        "//   SELECT id, name, salary FROM employee WHERE dept_id = dept_id;\n" +
        "// END\n\n" +
        "public static void listEmployees(\n" +
        "        Connection con, int deptId) throws SQLException {\n\n" +
        "    try (CallableStatement cs =\n" +
        "            con.prepareCall(\"{call list_employees_by_dept(?)}\")) {\n\n" +
        "        cs.setInt(1, deptId);\n" +
        "        boolean hasResultSet = cs.execute();\n\n" +
        "        if (hasResultSet) {\n" +
        "            try (ResultSet rs = cs.getResultSet()) {\n" +
        "                System.out.printf(\"%-5s %-20s %10s%n\", \"ID\", \"Name\", \"Salary\");\n" +
        "                System.out.println(\"-\".repeat(38));\n" +
        "                while (rs.next()) {\n" +
        "                    System.out.printf(\"%-5d %-20s %10.2f%n\",\n" +
        "                        rs.getInt(\"id\"),\n" +
        "                        rs.getString(\"name\"),\n" +
        "                        rs.getDouble(\"salary\"));\n" +
        "                }\n" +
        "            }\n" +
        "        }\n" +
        "    }\n" +
        "}",
    },
  ],

  keyTakeaways: [
    "CallableStatement uses the escape syntax {call proc_name(?,?)} to invoke stored procedures.",
    "IN parameters are bound with setXxx() before calling execute().",
    "OUT parameters must be registered with registerOutParameter(index, Types.XXX) before execute() and read with getXxx() after.",
    "Stored procedures improve security (no raw SQL in app), performance (precompiled in DB), and maintainability.",
    "Procedures can return ResultSets — retrieve with cs.getResultSet() after a true return from cs.execute().",
  ],

  practiceQuestions: [
    mcq(
      "callable-stmt-q1",
      "What must you do with an OUT parameter in a CallableStatement BEFORE calling execute()?",
      [
        "A. Call getXxx() to initialise it to a default value.",
        "B. Call registerOutParameter(index, Types.XXX) to tell the driver its SQL type.",
        "C. Call setNull(index, Types.XXX) to mark it as output-only.",
        "D. Nothing — OUT parameters are detected automatically.",
      ],
      "B",
      "Before execute(), every OUT (or INOUT) parameter must be registered via " +
        "registerOutParameter(index, sqlType). This informs the JDBC driver of the SQL type " +
        "it should expect from the database so it can correctly unmarshal the value when you " +
        "later call getInt(), getString(), etc."
    ),
    mcq(
      "callable-stmt-q2",
      "Which JDBC escape syntax is used to call a stored function that returns a single value?",
      [
        "A. {call func_name(?)}",
        "B. {? = call func_name(?)}",
        "C. CALL func_name(?, ?)",
        "D. EXECUTE func_name(?)",
      ],
      "B",
      "For stored functions (which return a value), the JDBC escape syntax places a ? before " +
        "the equals sign: {? = call func_name(...)}. The return value is registered as an " +
        "OUT parameter at index 1 and retrieved with getXxx(1) after execute()."
    ),
    coding(
      "callable-stmt-q3",
      "Write a method `getProductPrice(Connection con, int productId)` that calls a stored " +
        "procedure named 'fetch_price' with one IN parameter (productId) and one OUT parameter " +
        "(price, DOUBLE). Return the price as a double.",
      "import java.sql.*;\n\n" +
        "public class PriceService {\n" +
        "    public static double getProductPrice(Connection con, int productId)\n" +
        "            throws SQLException {\n" +
        "        // TODO: use CallableStatement\n" +
        "        return 0.0;\n" +
        "    }\n" +
        "}",
      "import java.sql.*;\n\n" +
        "public class PriceService {\n" +
        "    public static double getProductPrice(Connection con, int productId)\n" +
        "            throws SQLException {\n" +
        "        try (CallableStatement cs =\n" +
        "                con.prepareCall(\"{call fetch_price(?, ?)}\")) {\n" +
        "            cs.setInt(1, productId);                    // IN\n" +
        "            cs.registerOutParameter(2, Types.DOUBLE);   // OUT\n" +
        "            cs.execute();\n" +
        "            return cs.getDouble(2);\n" +
        "        }\n" +
        "    }\n" +
        "}"
    ),
  ],
};

// ─────────────────────────────────────────────
// 6. Batch Processing
// ─────────────────────────────────────────────
const TOPIC_BATCH_PROCESSING = {
  id: "batch-processing",
  title: "Batch Processing",
  courseId: "java-advanced",
  section: "adv-jdbc",
  prev: "callable-stmt",
  next: "transaction-mgmt",

  introduction:
    "Every JDBC execute() call is a network round-trip: the application sends SQL to the database, " +
    "the database processes it, and a response travels back. For bulk operations (inserting 10 000 " +
    "rows, updating large datasets), this means 10 000 round-trips — which can take minutes. " +
    "Batch processing packages multiple SQL statements into a single network call, reducing " +
    "round-trips from N to 1 and often improving throughput by 10–100x.",

  realWorldAnalogy: {
    title: "Courier Pick-up vs. One Package at a Time",
    body:
      "Imagine sending 500 parcels to the post office. Walking there with one parcel at a time " +
      "takes 500 trips. Instead, a courier collects all 500 parcels in one truck — one trip. " +
      "Batch processing works the same way: instead of 500 individual SQL calls, you queue all " +
      "500 statements in a batch and send them in one network round-trip.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "Statement Batch vs PreparedStatement Batch",
      explanation:
        "Both Statement and PreparedStatement support batching:\n\n" +
        "Statement batch: call stmt.addBatch(sqlString) for each SQL string, then stmt.executeBatch(). " +
        "Good for heterogeneous statements (DDL, mixed DML), but vulnerable to injection.\n\n" +
        "PreparedStatement batch (preferred): prepare one parameterised SQL string, " +
        "then in a loop: bind parameters → ps.addBatch() → repeat. Call ps.executeBatch() once. " +
        "This is faster (driver can optimise repeated identical structures) and safe.\n\n" +
        "executeBatch() returns an int[] where each element is the update count for that statement " +
        "(or Statement.SUCCESS_NO_INFO if the count is unavailable).",
      code:
        "// Statement batch (heterogeneous — use when statements differ)\n" +
        "try (Statement stmt = con.createStatement()) {\n" +
        "    stmt.addBatch(\"INSERT INTO log (msg) VALUES ('startup')\");\n" +
        "    stmt.addBatch(\"UPDATE config SET value='Y' WHERE key='init'\");\n" +
        "    stmt.addBatch(\"DELETE FROM temp_data WHERE created < NOW() - INTERVAL 1 DAY\");\n" +
        "    int[] counts = stmt.executeBatch();\n" +
        "    System.out.println(\"Batch executed. Statements: \" + counts.length);\n" +
        "}\n\n" +
        "// PreparedStatement batch (homogeneous — preferred for bulk inserts)\n" +
        "String sql = \"INSERT INTO product (name, price) VALUES (?, ?)\";\n" +
        "try (PreparedStatement ps = con.prepareStatement(sql)) {\n" +
        "    for (int i = 1; i <= 1000; i++) {\n" +
        "        ps.setString(1, \"Product-\" + i);\n" +
        "        ps.setDouble(2, i * 1.5);\n" +
        "        ps.addBatch();  // queue this set of parameters\n" +
        "        if (i % 200 == 0) ps.executeBatch(); // flush every 200 to avoid memory pressure\n" +
        "    }\n" +
        "    ps.executeBatch(); // flush remaining\n" +
        "}",
    },
    {
      step: 2,
      title: "MySQL rewriteBatchedStatements Optimisation",
      explanation:
        "By default, MySQL Connector/J sends each addBatch() item as a separate statement even during " +
        "executeBatch(). Setting rewriteBatchedStatements=true in the connection URL causes the driver " +
        "to rewrite the batch as a multi-row INSERT:\n" +
        "  INSERT INTO product (name, price) VALUES ('P1', 1.5), ('P2', 3.0), ...\n\n" +
        "This single compound INSERT is processed in one server parse-and-execute cycle, often " +
        "giving 5–20x additional speedup over basic batching.",
      code:
        "// Add rewriteBatchedStatements=true to the JDBC URL\n" +
        "String url = \"jdbc:mysql://localhost:3306/shop\" +\n" +
        "             \"?rewriteBatchedStatements=true&serverTimezone=UTC\";\n\n" +
        "try (Connection con = DriverManager.getConnection(url, \"root\", \"pass\");\n" +
        "     PreparedStatement ps = con.prepareStatement(\n" +
        "         \"INSERT INTO product (name, price) VALUES (?, ?)\")) {\n\n" +
        "    con.setAutoCommit(false); // combine with a transaction for speed\n" +
        "    for (int i = 1; i <= 10_000; i++) {\n" +
        "        ps.setString(1, \"Item-\" + i);\n" +
        "        ps.setDouble(2, Math.random() * 100);\n" +
        "        ps.addBatch();\n" +
        "        if (i % 500 == 0) ps.executeBatch();\n" +
        "    }\n" +
        "    ps.executeBatch();\n" +
        "    con.commit();\n" +
        "    System.out.println(\"10 000 rows inserted in one transaction.\");\n" +
        "} catch (SQLException e) {\n" +
        "    con.rollback();\n" +
        "    throw e;\n" +
        "}",
    },
    {
      step: 3,
      title: "Error Handling with BatchUpdateException",
      explanation:
        "If one or more statements in the batch fail, the driver throws BatchUpdateException " +
        "(a subclass of SQLException). Call getUpdateCounts() on the exception to get the int[] — " +
        "items that succeeded contain the row count; failed items contain Statement.EXECUTE_FAILED (-3).\n\n" +
        "Behaviour on partial failure is driver/database dependent: some databases abort the " +
        "entire batch, others continue. Wrapping the batch in a transaction (setAutoCommit(false)) " +
        "ensures you can roll back atomically if any statement fails.",
      code:
        "import java.sql.*;\n\n" +
        "public class BatchErrorDemo {\n" +
        "    public static void safeBatchInsert(\n" +
        "            Connection con, String[][] data) throws SQLException {\n\n" +
        "        con.setAutoCommit(false);\n" +
        "        String sql = \"INSERT INTO department (id, name) VALUES (?, ?)\";\n\n" +
        "        try (PreparedStatement ps = con.prepareStatement(sql)) {\n" +
        "            for (String[] row : data) {\n" +
        "                ps.setInt(1, Integer.parseInt(row[0]));\n" +
        "                ps.setString(2, row[1]);\n" +
        "                ps.addBatch();\n" +
        "            }\n\n" +
        "            try {\n" +
        "                int[] counts = ps.executeBatch();\n" +
        "                con.commit();\n" +
        "                System.out.println(\"Batch succeeded: \" + counts.length + \" rows.\");\n" +
        "            } catch (BatchUpdateException bue) {\n" +
        "                con.rollback();\n" +
        "                int[] counts = bue.getUpdateCounts();\n" +
        "                for (int i = 0; i < counts.length; i++) {\n" +
        "                    if (counts[i] == Statement.EXECUTE_FAILED) {\n" +
        "                        System.err.println(\"Row \" + i + \" FAILED\");\n" +
        "                    }\n" +
        "                }\n" +
        "                throw bue;\n" +
        "            }\n" +
        "        }\n" +
        "    }\n" +
        "}",
    },
  ],

  keyTakeaways: [
    "Batch processing reduces N round-trips to 1, dramatically improving throughput for bulk DML.",
    "Use PreparedStatement batch (addBatch() after binding parameters) for homogeneous inserts/updates.",
    "executeBatch() returns an int[] with the update count for each batched statement.",
    "MySQL: add rewriteBatchedStatements=true to the JDBC URL for multi-row INSERT rewriting.",
    "Wrap batches in a transaction (setAutoCommit(false)) and catch BatchUpdateException for atomic error handling.",
  ],

  practiceQuestions: [
    mcq(
      "batch-processing-q1",
      "What does executeBatch() return, and what does Statement.EXECUTE_FAILED (-3) in that array indicate?",
      [
        "A. A boolean[] where false means the statement failed.",
        "B. An int[] of update counts; EXECUTE_FAILED means that particular statement failed.",
        "C. A ResultSet[] containing error messages for failed statements.",
        "D. An int[] of row counts; EXECUTE_FAILED means no rows were affected.",
      ],
      "B",
      "executeBatch() returns an int[] where each element is the update count for the corresponding " +
        "batched statement. A value of Statement.EXECUTE_FAILED (-3) signals that the driver could " +
        "determine that specific statement failed (available via BatchUpdateException.getUpdateCounts())."
    ),
    mcq(
      "batch-processing-q2",
      "Which MySQL JDBC URL parameter enables the driver to rewrite a PreparedStatement batch as a single multi-row INSERT?",
      [
        "A. batchMode=true",
        "B. multiRowInsert=true",
        "C. rewriteBatchedStatements=true",
        "D. useBulkInsert=true",
      ],
      "C",
      "Adding rewriteBatchedStatements=true to the MySQL connection URL instructs Connector/J " +
        "to rewrite batched INSERT statements into a single compound INSERT ... VALUES (...),(...),... " +
        "statement, significantly reducing server-side overhead."
    ),
    coding(
      "batch-processing-q3",
      "Write a method `batchInsertScores(Connection con, int[] studentIds, int[] scores)` that " +
        "inserts all (studentId, score) pairs into a 'test_score' table in a single PreparedStatement batch.",
      "import java.sql.*;\n\n" +
        "public class ScoreRepository {\n" +
        "    public static void batchInsertScores(\n" +
        "            Connection con, int[] studentIds, int[] scores) throws SQLException {\n" +
        "        // TODO: use PreparedStatement batch\n" +
        "    }\n" +
        "}",
      "import java.sql.*;\n\n" +
        "public class ScoreRepository {\n" +
        "    public static void batchInsertScores(\n" +
        "            Connection con, int[] studentIds, int[] scores) throws SQLException {\n" +
        "        String sql = \"INSERT INTO test_score (student_id, score) VALUES (?, ?)\";\n" +
        "        try (PreparedStatement ps = con.prepareStatement(sql)) {\n" +
        "            for (int i = 0; i < studentIds.length; i++) {\n" +
        "                ps.setInt(1, studentIds[i]);\n" +
        "                ps.setInt(2, scores[i]);\n" +
        "                ps.addBatch();\n" +
        "            }\n" +
        "            int[] results = ps.executeBatch();\n" +
        "            System.out.println(\"Inserted \" + results.length + \" scores.\");\n" +
        "        }\n" +
        "    }\n" +
        "}"
    ),
  ],
};

// ─────────────────────────────────────────────
// 7. Transaction Management
// ─────────────────────────────────────────────
const TOPIC_TRANSACTION_MGMT = {
  id: "transaction-mgmt",
  title: "Transaction Management",
  courseId: "java-advanced",
  section: "adv-jdbc",
  prev: "batch-processing",
  next: "resultset-types",

  introduction:
    "A database transaction is a sequence of SQL operations treated as a single logical unit of work. " +
    "JDBC gives you direct control over transaction boundaries through Connection.setAutoCommit(false), " +
    "commit(), and rollback(). Proper transaction management is critical for data integrity — " +
    "especially in financial, inventory, or any multi-step operations where partial completion " +
    "would leave the database in an inconsistent state.",

  realWorldAnalogy: {
    title: "Bank Transfer",
    body:
      "Transferring money between accounts involves two steps: debit account A and credit account B. " +
      "If the system crashes after the debit but before the credit, money vanishes. A transaction " +
      "guarantees that either both steps happen (commit) or neither does (rollback). This is the " +
      "essence of transaction management — all-or-nothing execution.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "ACID Properties and AutoCommit",
      explanation:
        "ACID defines the four guarantees of a transaction:\n" +
        "  Atomicity   — all statements succeed or all are rolled back (all-or-nothing).\n" +
        "  Consistency — the database moves from one valid state to another; constraints never violated.\n" +
        "  Isolation   — concurrent transactions see a consistent view; their changes do not interfere mid-flight.\n" +
        "  Durability  — committed changes survive crashes (written to disk/WAL).\n\n" +
        "By default, JDBC connections have autoCommit=true — each statement is immediately committed. " +
        "For multi-statement transactions, call con.setAutoCommit(false) first.",
      code:
        "import java.sql.*;\n\n" +
        "public class TransactionDemo {\n\n" +
        "    // Bad — autoCommit=true (default): each statement commits independently\n" +
        "    // If step 2 fails, step 1 is already permanently committed — inconsistency!\n" +
        "    public static void unsafeTransfer(\n" +
        "            Connection con, int fromId, int toId, double amount)\n" +
        "            throws SQLException {\n" +
        "        // autoCommit is true — each UPDATE commits immediately\n" +
        "        String debit  = \"UPDATE account SET balance = balance - ? WHERE id = ?\";\n" +
        "        String credit = \"UPDATE account SET balance = balance + ? WHERE id = ?\";\n" +
        "        try (PreparedStatement ps1 = con.prepareStatement(debit);\n" +
        "             PreparedStatement ps2 = con.prepareStatement(credit)) {\n" +
        "            ps1.setDouble(1, amount); ps1.setInt(2, fromId); ps1.executeUpdate(); // committed!\n" +
        "            // crash here => fromId is debited, toId never credited\n" +
        "            ps2.setDouble(1, amount); ps2.setInt(2, toId);   ps2.executeUpdate();\n" +
        "        }\n" +
        "    }\n" +
        "}",
    },
    {
      step: 2,
      title: "commit() and rollback() — Safe Transaction Pattern",
      explanation:
        "The standard JDBC transaction pattern:\n" +
        "  1. con.setAutoCommit(false)\n" +
        "  2. Execute all SQL statements.\n" +
        "  3. con.commit() on success — changes become permanent.\n" +
        "  4. con.rollback() in the catch block — undo all changes if anything fails.\n" +
        "  5. Restore con.setAutoCommit(true) in finally (important if using a pooled connection).\n\n" +
        "Savepoints allow partial rollbacks — you can rollback to a savepoint without undoing " +
        "work done before it.",
      code:
        "public static void safeTransfer(\n" +
        "        Connection con, int fromId, int toId, double amount)\n" +
        "        throws SQLException {\n\n" +
        "    boolean originalAutoCommit = con.getAutoCommit();\n" +
        "    con.setAutoCommit(false);\n\n" +
        "    try (PreparedStatement debit = con.prepareStatement(\n" +
        "             \"UPDATE account SET balance = balance - ? WHERE id = ?\");\n" +
        "         PreparedStatement credit = con.prepareStatement(\n" +
        "             \"UPDATE account SET balance = balance + ? WHERE id = ?\")) {\n\n" +
        "        debit.setDouble(1, amount);  debit.setInt(2, fromId);  debit.executeUpdate();\n" +
        "        credit.setDouble(1, amount); credit.setInt(2, toId);   credit.executeUpdate();\n\n" +
        "        con.commit();  // both succeeded — make permanent\n" +
        "        System.out.printf(\"Transferred %.2f from %d to %d%n\", amount, fromId, toId);\n\n" +
        "    } catch (SQLException e) {\n" +
        "        con.rollback();  // undo everything\n" +
        "        throw e;\n" +
        "    } finally {\n" +
        "        con.setAutoCommit(originalAutoCommit); // restore for pooled connections\n" +
        "    }\n" +
        "}",
    },
    {
      step: 3,
      title: "Savepoints and Isolation Levels",
      explanation:
        "Savepoints let you mark a point within a transaction and roll back only to that point:\n" +
        "  Savepoint sp = con.setSavepoint(\"after_step1\");\n" +
        "  con.rollback(sp);      // undoes work after sp, keeps work before sp\n" +
        "  con.releaseSavepoint(sp); // frees the savepoint\n\n" +
        "Isolation levels control visibility of uncommitted data between concurrent transactions:\n" +
        "  READ_UNCOMMITTED — allows dirty reads (fastest, least safe).\n" +
        "  READ_COMMITTED   — no dirty reads; allows non-repeatable reads (most databases' default).\n" +
        "  REPEATABLE_READ  — no dirty/non-repeatable reads; allows phantom reads (MySQL InnoDB default).\n" +
        "  SERIALIZABLE     — fully isolated; highest consistency, lowest concurrency.\n\n" +
        "Set with: con.setTransactionIsolation(Connection.TRANSACTION_REPEATABLE_READ);",
      code:
        "// Savepoint example\n" +
        "con.setAutoCommit(false);\n" +
        "try {\n" +
        "    stmt.executeUpdate(\"INSERT INTO order_header (id) VALUES (101)\");\n" +
        "    Savepoint sp = con.setSavepoint(\"header_saved\");\n\n" +
        "    try {\n" +
        "        stmt.executeUpdate(\"INSERT INTO order_line (order_id, item) VALUES (101, 'Widget')\");\n" +
        "        // if this line fails:\n" +
        "    } catch (SQLException e) {\n" +
        "        con.rollback(sp); // undo order_line INSERT, keep order_header INSERT\n" +
        "        System.out.println(\"Line insert failed; header kept.\");\n" +
        "    } finally {\n" +
        "        con.releaseSavepoint(sp);\n" +
        "    }\n" +
        "    con.commit();\n" +
        "} catch (SQLException e) {\n" +
        "    con.rollback();\n" +
        "    throw e;\n" +
        "}\n\n" +
        "// Isolation level\n" +
        "con.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);\n" +
        "// Prevents: dirty reads\n" +
        "// Allows:   non-repeatable reads, phantom reads",
    },
  ],

  keyTakeaways: [
    "ACID: Atomicity (all-or-nothing), Consistency (valid state transitions), Isolation (concurrent safety), Durability (crash-safe).",
    "Disable autoCommit with con.setAutoCommit(false); call commit() on success and rollback() in catch.",
    "Always restore autoCommit in finally when using pooled connections to avoid corrupting the next borrower.",
    "Savepoints enable partial rollbacks within a transaction without discarding all prior work.",
    "Isolation levels (READ_UNCOMMITTED → SERIALIZABLE) trade concurrency for consistency; READ_COMMITTED is the common default.",
  ],

  practiceQuestions: [
    mcq(
      "transaction-mgmt-q1",
      "Which ACID property guarantees that a committed transaction's changes survive a system crash?",
      [
        "A. Atomicity",
        "B. Consistency",
        "C. Isolation",
        "D. Durability",
      ],
      "D",
      "Durability guarantees that once a transaction is committed, its changes are permanently " +
        "written to non-volatile storage (disk / write-ahead log). The data survives power failures, " +
        "crashes, and restarts."
    ),
    mcq(
      "transaction-mgmt-q2",
      "In the context of transaction isolation, what is a 'dirty read'?",
      [
        "A. Reading a row that was deleted by a committed transaction.",
        "B. Reading uncommitted data from another transaction that may later be rolled back.",
        "C. Reading the same row twice and getting different values.",
        "D. Reading rows that appeared or disappeared due to another transaction's INSERT/DELETE.",
      ],
      "B",
      "A dirty read occurs when transaction T1 reads a row that transaction T2 has modified " +
        "but not yet committed. If T2 later rolls back, T1 has read data that never officially existed."
    ),
    coding(
      "transaction-mgmt-q3",
      "Write a method `deductInventory(Connection con, int productId, int qty)` that deducts " +
        "qty from 'inventory.stock' for the given productId. If stock would go below zero, " +
        "throw an IllegalStateException and rollback. Use a transaction.",
      "import java.sql.*;\n\n" +
        "public class InventoryService {\n" +
        "    public static void deductInventory(\n" +
        "            Connection con, int productId, int qty) throws SQLException {\n" +
        "        // TODO: implement with transaction, rollback if stock < 0\n" +
        "    }\n" +
        "}",
      "import java.sql.*;\n\n" +
        "public class InventoryService {\n" +
        "    public static void deductInventory(\n" +
        "            Connection con, int productId, int qty) throws SQLException {\n\n" +
        "        boolean prev = con.getAutoCommit();\n" +
        "        con.setAutoCommit(false);\n" +
        "        try {\n" +
        "            // Check current stock\n" +
        "            int stock;\n" +
        "            try (PreparedStatement ps = con.prepareStatement(\n" +
        "                    \"SELECT stock FROM inventory WHERE product_id = ?\")) {\n" +
        "                ps.setInt(1, productId);\n" +
        "                try (ResultSet rs = ps.executeQuery()) {\n" +
        "                    if (!rs.next()) throw new IllegalStateException(\"Product not found: \" + productId);\n" +
        "                    stock = rs.getInt(\"stock\");\n" +
        "                }\n" +
        "            }\n" +
        "            if (stock - qty < 0) {\n" +
        "                con.rollback();\n" +
        "                throw new IllegalStateException(\"Insufficient stock: \" + stock + \" < \" + qty);\n" +
        "            }\n" +
        "            try (PreparedStatement ps = con.prepareStatement(\n" +
        "                    \"UPDATE inventory SET stock = stock - ? WHERE product_id = ?\")) {\n" +
        "                ps.setInt(1, qty);\n" +
        "                ps.setInt(2, productId);\n" +
        "                ps.executeUpdate();\n" +
        "            }\n" +
        "            con.commit();\n" +
        "        } catch (SQLException e) {\n" +
        "            con.rollback();\n" +
        "            throw e;\n" +
        "        } finally {\n" +
        "            con.setAutoCommit(prev);\n" +
        "        }\n" +
        "    }\n" +
        "}"
    ),
  ],
};

// ─────────────────────────────────────────────
// 8. ResultSet Types
// ─────────────────────────────────────────────
const TOPIC_RESULTSET_TYPES = {
  id: "resultset-types",
  title: "ResultSet Types",
  courseId: "java-advanced",
  section: "adv-jdbc",
  prev: "transaction-mgmt",
  next: "rowset",

  introduction:
    "By default, a JDBC ResultSet is forward-only and read-only — the cursor moves only forward " +
    "with next() and you cannot modify the data. JDBC also supports scrollable ResultSets (cursor " +
    "can move backwards, jump to absolute/relative positions) and updatable ResultSets (you can " +
    "modify rows in-place without writing a separate UPDATE statement). Choosing the right type " +
    "balances flexibility, memory usage, and database load.",

  realWorldAnalogy: {
    title: "Book vs. Flipbook vs. Interactive eBook",
    body:
      "TYPE_FORWARD_ONLY is like a scroll — you read from top to bottom without going back. " +
      "TYPE_SCROLL_INSENSITIVE is like a printed book — you can flip to any page, but the content " +
      "is a snapshot of when it was printed (changes by others are not reflected). " +
      "TYPE_SCROLL_SENSITIVE is like a live collaborative document — you can navigate anywhere " +
      "and you see live edits from other users in real time.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "ResultSet Types and Concurrency Constants",
      explanation:
        "ResultSet type is specified as the first argument to con.createStatement() or " +
        "con.prepareStatement():\n\n" +
        "  TYPE_FORWARD_ONLY (default)         — cursor moves forward only; most efficient.\n" +
        "  TYPE_SCROLL_INSENSITIVE             — scrollable; data is a snapshot (insensitive to concurrent changes).\n" +
        "  TYPE_SCROLL_SENSITIVE               — scrollable; reflects changes made by others (live view).\n\n" +
        "Concurrency constant is the second argument:\n" +
        "  CONCUR_READ_ONLY (default)  — cannot update rows through the ResultSet.\n" +
        "  CONCUR_UPDATABLE            — can update rows in-place using updateXxx() + updateRow().",
      code:
        "import java.sql.*;\n\n" +
        "// Forward-only, read-only (default — most common)\n" +
        "Statement fwd = con.createStatement(\n" +
        "    ResultSet.TYPE_FORWARD_ONLY,\n" +
        "    ResultSet.CONCUR_READ_ONLY);\n\n" +
        "// Scrollable snapshot, read-only\n" +
        "Statement scroll = con.createStatement(\n" +
        "    ResultSet.TYPE_SCROLL_INSENSITIVE,\n" +
        "    ResultSet.CONCUR_READ_ONLY);\n\n" +
        "// Scrollable snapshot, updatable\n" +
        "Statement upd = con.createStatement(\n" +
        "    ResultSet.TYPE_SCROLL_INSENSITIVE,\n" +
        "    ResultSet.CONCUR_UPDATABLE);",
    },
    {
      step: 2,
      title: "Scrollable ResultSet Navigation Methods",
      explanation:
        "Once you have a TYPE_SCROLL_INSENSITIVE or TYPE_SCROLL_SENSITIVE ResultSet, you can " +
        "use these navigation methods:\n" +
        "  first()            — move to row 1; returns false if empty.\n" +
        "  last()             — move to last row.\n" +
        "  absolute(n)        — move to row n (positive from start, negative from end).\n" +
        "  relative(n)        — move n rows from current position (positive = forward, negative = back).\n" +
        "  previous()         — move one row back.\n" +
        "  beforeFirst()      — move before row 1 (initial position).\n" +
        "  afterLast()        — move after last row.\n" +
        "  getRow()           — current row number (1-based); 0 if not on a valid row.",
      code:
        "try (Statement stmt = con.createStatement(\n" +
        "        ResultSet.TYPE_SCROLL_INSENSITIVE,\n" +
        "        ResultSet.CONCUR_READ_ONLY);\n" +
        "     ResultSet rs = stmt.executeQuery(\"SELECT id, name FROM student ORDER BY id\")) {\n\n" +
        "    // Jump to last row to get total count\n" +
        "    if (rs.last()) {\n" +
        "        System.out.println(\"Total rows: \" + rs.getRow());\n" +
        "    }\n\n" +
        "    // Move to absolute position\n" +
        "    rs.absolute(3);  // row 3\n" +
        "    System.out.println(\"Row 3: \" + rs.getString(\"name\"));\n\n" +
        "    // Go back one row\n" +
        "    rs.relative(-1); // row 2\n" +
        "    System.out.println(\"Row 2: \" + rs.getString(\"name\"));\n\n" +
        "    // Reset and iterate forward\n" +
        "    rs.beforeFirst();\n" +
        "    while (rs.next()) {\n" +
        "        System.out.println(rs.getInt(\"id\") + \" - \" + rs.getString(\"name\"));\n" +
        "    }\n" +
        "}",
    },
    {
      step: 3,
      title: "Updatable ResultSet and ResultSetMetaData",
      explanation:
        "With CONCUR_UPDATABLE, you can modify rows directly through the ResultSet:\n" +
        "  updateString(col, val) / updateInt(col, val) — set new column values.\n" +
        "  updateRow() — write the changes to the database for the current row.\n" +
        "  deleteRow() — delete the current row.\n" +
        "  moveToInsertRow() + updateXxx() + insertRow() — insert a new row.\n\n" +
        "ResultSetMetaData (rs.getMetaData()) describes the result set structure:\n" +
        "  getColumnCount()       — number of columns.\n" +
        "  getColumnName(i)       — column name.\n" +
        "  getColumnTypeName(i)   — SQL type name (VARCHAR, INT, etc.).\n" +
        "  getColumnDisplaySize(i)— display width.",
      code:
        "// Updatable ResultSet — update salary in-place\n" +
        "try (Statement stmt = con.createStatement(\n" +
        "        ResultSet.TYPE_SCROLL_INSENSITIVE,\n" +
        "        ResultSet.CONCUR_UPDATABLE);\n" +
        "     ResultSet rs = stmt.executeQuery(\n" +
        "         \"SELECT id, name, salary FROM employee WHERE dept = 'IT'\")) {\n\n" +
        "    while (rs.next()) {\n" +
        "        double newSalary = rs.getDouble(\"salary\") * 1.10; // 10% raise\n" +
        "        rs.updateDouble(\"salary\", newSalary);\n" +
        "        rs.updateRow(); // write change to DB\n" +
        "    }\n" +
        "}\n\n" +
        "// ResultSetMetaData — inspect column information\n" +
        "try (Statement stmt = con.createStatement();\n" +
        "     ResultSet rs = stmt.executeQuery(\"SELECT * FROM employee LIMIT 1\")) {\n\n" +
        "    ResultSetMetaData meta = rs.getMetaData();\n" +
        "    int cols = meta.getColumnCount();\n" +
        "    System.out.println(\"Columns: \" + cols);\n" +
        "    for (int i = 1; i <= cols; i++) {\n" +
        "        System.out.printf(\"  %d: %-20s  type=%-12s  size=%d%n\",\n" +
        "            i, meta.getColumnName(i),\n" +
        "            meta.getColumnTypeName(i),\n" +
        "            meta.getColumnDisplaySize(i));\n" +
        "    }\n" +
        "}",
    },
  ],

  keyTakeaways: [
    "TYPE_FORWARD_ONLY (default) is fastest; TYPE_SCROLL_INSENSITIVE gives a scrollable snapshot; TYPE_SCROLL_SENSITIVE reflects live changes.",
    "CONCUR_READ_ONLY (default) is for reading; CONCUR_UPDATABLE allows in-place row modifications via updateXxx()/updateRow().",
    "Scrollable navigation methods: first(), last(), absolute(n), relative(n), previous(), beforeFirst(), afterLast().",
    "Updatable ResultSets require the query to select from a single table with the primary key included.",
    "ResultSetMetaData provides column metadata (count, name, type, size) — useful for dynamic or generic result processing.",
  ],

  practiceQuestions: [
    mcq(
      "resultset-types-q1",
      "Which ResultSet type provides a scrollable cursor that shows a snapshot of data at query execution time and does not reflect subsequent changes by other transactions?",
      [
        "A. TYPE_FORWARD_ONLY",
        "B. TYPE_SCROLL_SENSITIVE",
        "C. TYPE_SCROLL_INSENSITIVE",
        "D. TYPE_STATIC",
      ],
      "C",
      "TYPE_SCROLL_INSENSITIVE creates a scrollable cursor backed by a snapshot of the data at " +
        "the time the query was executed. It allows forward and backward navigation but does not " +
        "show changes made by other transactions after the ResultSet was opened."
    ),
    mcq(
      "resultset-types-q2",
      "After calling rs.updateInt('score', 95) on an updatable ResultSet, what additional call is required to persist the change to the database?",
      [
        "A. rs.commitRow()",
        "B. con.commit()",
        "C. rs.updateRow()",
        "D. rs.refreshRow()",
      ],
      "C",
      "updateXxx() methods only buffer the new values in the ResultSet. Calling updateRow() " +
        "sends the buffered changes to the database as an UPDATE statement. Without updateRow(), " +
        "the modifications are discarded when the cursor moves."
    ),
    coding(
      "resultset-types-q3",
      "Write a method `printColumnInfo(Connection con, String tableName)` that uses ResultSetMetaData " +
        "to print the index, name, and SQL type name of every column in the given table.",
      "import java.sql.*;\n\n" +
        "public class MetaDataDemo {\n" +
        "    public static void printColumnInfo(Connection con, String tableName)\n" +
        "            throws SQLException {\n" +
        "        // TODO: use ResultSetMetaData\n" +
        "    }\n" +
        "}",
      "import java.sql.*;\n\n" +
        "public class MetaDataDemo {\n" +
        "    public static void printColumnInfo(Connection con, String tableName)\n" +
        "            throws SQLException {\n" +
        "        String sql = \"SELECT * FROM \" + tableName + \" WHERE 1=0\"; // no rows needed\n" +
        "        try (PreparedStatement ps = con.prepareStatement(sql);\n" +
        "             ResultSet rs = ps.executeQuery()) {\n" +
        "            ResultSetMetaData meta = rs.getMetaData();\n" +
        "            int cols = meta.getColumnCount();\n" +
        "            System.out.println(\"Table: \" + tableName + \"  (\" + cols + \" columns)\");\n" +
        "            for (int i = 1; i <= cols; i++) {\n" +
        "                System.out.printf(\"  [%2d] %-25s  %s%n\",\n" +
        "                    i, meta.getColumnName(i), meta.getColumnTypeName(i));\n" +
        "            }\n" +
        "        }\n" +
        "    }\n" +
        "}"
    ),
  ],
};

// ─────────────────────────────────────────────
// 9. RowSet
// ─────────────────────────────────────────────
const TOPIC_ROWSET = {
  id: "rowset",
  title: "RowSet",
  courseId: "java-advanced",
  section: "adv-jdbc",
  prev: "resultset-types",
  next: "servlet-intro",

  introduction:
    "RowSet extends the ResultSet interface and adds significant capabilities: it is a JavaBean " +
    "(implements Serializable, fires property-change events), and most importantly it supports a " +
    "disconnected model — data can be fetched from the database, the connection closed, and the " +
    "data used offline (in GUI components, sent over a network, etc.) and later synchronised back. " +
    "Java 7 introduced RowSetFactory (javax.sql.rowset.RowSetProvider) as the standard way to " +
    "create RowSet instances.",

  realWorldAnalogy: {
    title: "Offline Document Editing",
    body:
      "Imagine downloading a spreadsheet from a server, closing your internet connection, editing " +
      "the data on a plane, then syncing changes when you land. CachedRowSet works exactly like " +
      "this: it fetches data from the database, disconnects, lets you work with the data offline, " +
      "and can propagate changes back to the database when you reconnect.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "RowSet Hierarchy — Connected vs Disconnected",
      explanation:
        "The javax.sql.rowset package defines five RowSet subtypes:\n\n" +
        "  Connected:\n" +
        "    JdbcRowSet      — thin wrapper around ResultSet; keeps connection open; adds JavaBean/scrollable features.\n\n" +
        "  Disconnected:\n" +
        "    CachedRowSet    — fetches rows, closes connection, stores in memory; serialisable; most widely used.\n" +
        "    FilteredRowSet  — extends CachedRowSet with in-memory filtering (Predicate interface).\n" +
        "    JoinRowSet      — merges multiple CachedRowSets (like SQL JOIN) without a connection.\n" +
        "    WebRowSet       — extends CachedRowSet; can read/write XML (useful for web services).\n\n" +
        "RowSetFactory (Java 7+) creates instances via RowSetProvider.newFactory().",
      code:
        "import javax.sql.rowset.*;\nimport java.sql.*;\n\n" +
        "// Java 7+ factory approach\n" +
        "RowSetFactory factory = RowSetProvider.newFactory();\n\n" +
        "// Create a CachedRowSet (disconnected)\n" +
        "CachedRowSet crs = factory.createCachedRowSet();\n\n" +
        "// Create a JdbcRowSet (connected)\n" +
        "JdbcRowSet jrs = factory.createJdbcRowSet();\n\n" +
        "// Create a WebRowSet (disconnected + XML)\n" +
        "WebRowSet wrs = factory.createWebRowSet();\n\n" +
        "// Create a FilteredRowSet\n" +
        "FilteredRowSet frs = factory.createFilteredRowSet();\n\n" +
        "// Create a JoinRowSet\n" +
        "JoinRowSet jnrs = factory.createJoinRowSet();",
    },
    {
      step: 2,
      title: "CachedRowSet — Disconnected Data Processing",
      explanation:
        "CachedRowSet is populated either by providing connection details (it opens, fetches, and " +
        "closes the connection itself) or by calling populate(ResultSet) with an existing ResultSet. " +
        "Once populated, the connection is gone — you can scroll, filter, and update rows in memory. " +
        "Calling acceptChanges() (with a DataSource or new connection) propagates modifications back " +
        "to the database.\n\n" +
        "Because CachedRowSet implements Serializable, it can be passed between application tiers " +
        "(e.g., from a DAO layer to a presentation layer) without maintaining open database connections.",
      code:
        "import javax.sql.rowset.*;\nimport java.sql.*;\n\n" +
        "public class CachedRowSetDemo {\n" +
        "    public static CachedRowSet fetchProducts(\n" +
        "            String url, String user, String pass) throws SQLException {\n\n" +
        "        RowSetFactory factory = RowSetProvider.newFactory();\n" +
        "        CachedRowSet crs = factory.createCachedRowSet();\n\n" +
        "        // Option A: let CachedRowSet manage the connection\n" +
        "        crs.setUrl(url);\n" +
        "        crs.setUsername(user);\n" +
        "        crs.setPassword(pass);\n" +
        "        crs.setCommand(\"SELECT id, name, price FROM product WHERE price < ?\");\n" +
        "        crs.setDouble(1, 100.0);  // bind parameter\n" +
        "        crs.execute();            // opens conn, fetches, closes conn\n\n" +
        "        return crs; // return disconnected data — no DB connection held\n" +
        "    }\n\n" +
        "    public static void processCached(CachedRowSet crs) throws SQLException {\n" +
        "        // Fully disconnected — no live connection needed\n" +
        "        System.out.println(\"Products under $100:\");\n" +
        "        while (crs.next()) {\n" +
        "            System.out.printf(\"  %-30s  $%.2f%n\",\n" +
        "                crs.getString(\"name\"), crs.getDouble(\"price\"));\n" +
        "        }\n" +
        "    }\n" +
        "}",
    },
    {
      step: 3,
      title: "populate() from ResultSet and acceptChanges()",
      explanation:
        "When you already have a ResultSet (e.g., from a pooled DataSource query), use " +
        "crs.populate(rs) instead of configure-and-execute. This copies all rows into the " +
        "CachedRowSet and lets you close the original connection immediately.\n\n" +
        "To write modifications back:\n" +
        "  1. Navigate to a row and call updateXxx() + updateRow() (same as updatable ResultSet).\n" +
        "  2. Call crs.acceptChanges(connection) — the CachedRowSet generates and executes the " +
        "     necessary INSERT/UPDATE/DELETE statements against the database.",
      code:
        "import javax.sql.rowset.*;\nimport java.sql.*;\nimport javax.sql.DataSource;\n\n" +
        "public class CachedRowSetPopulate {\n\n" +
        "    // Populate from an existing ResultSet\n" +
        "    public static CachedRowSet loadEmployees(DataSource ds) throws SQLException {\n" +
        "        RowSetFactory factory = RowSetProvider.newFactory();\n" +
        "        CachedRowSet crs = factory.createCachedRowSet();\n\n" +
        "        try (Connection con = ds.getConnection();\n" +
        "             Statement st = con.createStatement();\n" +
        "             ResultSet rs = st.executeQuery(\n" +
        "                 \"SELECT id, name, salary FROM employee\")) {\n\n" +
        "            crs.populate(rs); // copies data; rs and con can now be closed\n" +
        "        }\n" +
        "        return crs; // fully disconnected\n" +
        "    }\n\n" +
        "    // Apply a raise offline, then sync back to DB\n" +
        "    public static void applyRaiseAndSync(\n" +
        "            CachedRowSet crs, DataSource ds) throws SQLException {\n\n" +
        "        crs.beforeFirst();\n" +
        "        while (crs.next()) {\n" +
        "            double newSalary = crs.getDouble(\"salary\") * 1.05;\n" +
        "            crs.updateDouble(\"salary\", newSalary);\n" +
        "            crs.updateRow(); // mark row as modified in memory\n" +
        "        }\n\n" +
        "        // Sync changes back to the database\n" +
        "        try (Connection con = ds.getConnection()) {\n" +
        "            crs.acceptChanges(con); // generates UPDATEs and executes them\n" +
        "            System.out.println(\"Salaries updated in database.\");\n" +
        "        }\n" +
        "    }\n" +
        "}",
    },
  ],

  keyTakeaways: [
    "RowSet extends ResultSet and adds JavaBean features (Serializable, event listeners, scrollable by default).",
    "CachedRowSet is disconnected: it fetches data, closes the connection, and holds rows in memory — serialisable across tiers.",
    "JdbcRowSet is connected: a scrollable, updatable, event-firing wrapper around a regular ResultSet.",
    "Use RowSetProvider.newFactory() (Java 7+) to create CachedRowSet, JdbcRowSet, WebRowSet, FilteredRowSet, or JoinRowSet.",
    "crs.populate(rs) copies a ResultSet into a CachedRowSet; crs.acceptChanges(con) syncs in-memory modifications back to the DB.",
  ],

  practiceQuestions: [
    mcq(
      "rowset-q1",
      "Which RowSet implementation can serialize data, pass it to a remote tier without a database connection, and later synchronise changes back to the database?",
      [
        "A. JdbcRowSet",
        "B. CachedRowSet",
        "C. FilteredRowSet (only)",
        "D. ResultSet",
      ],
      "B",
      "CachedRowSet is disconnected and implements Serializable. It fetches data from the database, " +
        "closes the connection, holds rows in memory, can be serialised and passed across application " +
        "tiers, and later calls acceptChanges() to synchronise modifications back to the database."
    ),
    mcq(
      "rowset-q2",
      "Which factory class introduced in Java 7 is the standard way to create RowSet instances?",
      [
        "A. RowSetFactory via RowSetProvider.newFactory()",
        "B. DriverManager.createRowSet()",
        "C. DataSource.getRowSet()",
        "D. Connection.createRowSet()",
      ],
      "A",
      "Java 7 introduced javax.sql.rowset.RowSetProvider with the static method newFactory() that " +
        "returns a RowSetFactory. Use factory.createCachedRowSet(), factory.createJdbcRowSet(), etc. " +
        "to obtain the desired RowSet implementation."
    ),
    coding(
      "rowset-q3",
      "Write a method `getHighEarners(DataSource ds, double minSalary)` that uses CachedRowSet " +
        "to fetch employees with salary >= minSalary from an 'employee' table (columns: id, name, salary) " +
        "and returns the CachedRowSet. The method should close the database connection before returning.",
      "import javax.sql.*;\nimport javax.sql.rowset.*;\nimport java.sql.*;\n\n" +
        "public class EmployeeDAO {\n" +
        "    public static CachedRowSet getHighEarners(\n" +
        "            DataSource ds, double minSalary) throws SQLException {\n" +
        "        // TODO: use CachedRowSet.populate()\n" +
        "        return null;\n" +
        "    }\n" +
        "}",
      "import javax.sql.*;\nimport javax.sql.rowset.*;\nimport java.sql.*;\n\n" +
        "public class EmployeeDAO {\n" +
        "    public static CachedRowSet getHighEarners(\n" +
        "            DataSource ds, double minSalary) throws SQLException {\n\n" +
        "        RowSetFactory factory = RowSetProvider.newFactory();\n" +
        "        CachedRowSet crs = factory.createCachedRowSet();\n\n" +
        "        try (Connection con = ds.getConnection();\n" +
        "             PreparedStatement ps = con.prepareStatement(\n" +
        "                 \"SELECT id, name, salary FROM employee WHERE salary >= ?\")) {\n" +
        "            ps.setDouble(1, minSalary);\n" +
        "            try (ResultSet rs = ps.executeQuery()) {\n" +
        "                crs.populate(rs); // copy into CachedRowSet\n" +
        "            }\n" +
        "        } // connection closed here — CachedRowSet is now disconnected\n\n" +
        "        return crs;\n" +
        "    }\n" +
        "}"
    ),
  ],
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const ADV_JAVA_PART1 = {
  "java-advanced::adv-jdbc::jdbc-arch":          TOPIC_JDBC_ARCH,
  "java-advanced::adv-jdbc::driver-types":        TOPIC_DRIVER_TYPES,
  "java-advanced::adv-jdbc::connection-pooling":  TOPIC_CONNECTION_POOLING,
  "java-advanced::adv-jdbc::prepared-stmt":       TOPIC_PREPARED_STMT,
  "java-advanced::adv-jdbc::callable-stmt":       TOPIC_CALLABLE_STMT,
  "java-advanced::adv-jdbc::batch-processing":    TOPIC_BATCH_PROCESSING,
  "java-advanced::adv-jdbc::transaction-mgmt":    TOPIC_TRANSACTION_MGMT,
  "java-advanced::adv-jdbc::resultset-types":     TOPIC_RESULTSET_TYPES,
  "java-advanced::adv-jdbc::rowset":              TOPIC_ROWSET,
};
