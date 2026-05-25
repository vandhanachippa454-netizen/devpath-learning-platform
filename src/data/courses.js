/* ─────────────────────────────────────────────────────────
   COURSE & TOPIC DATA  –  DevPath Learning Platform
   ───────────────────────────────────────────────────────── */

export const CATEGORIES = [
  "All", "Java", "Spring Boot", "DSA", "SQL", "MSSQL",
  "PostgreSQL", "Oracle", "Hadoop", "Spark", "Kafka",
  "AWS", "Azure", "Docker", "K8s", "DevOps", "AI Agents", "ML",
  "Hive", "PySpark",
];

export const DIFFICULTY = { BEGINNER: "Beginner", INTERMEDIATE: "Intermediate", ADVANCED: "Advanced" };

export const COURSES = [
  {
    id: "java-basics",
    title: "Basic Java",
    category: "Java",
    difficulty: DIFFICULTY.BEGINNER,
    topics: 23,
    icon: "☕",
    color: "from-amber-500 to-orange-600",
    shadow: "rgba(245,158,11,0.35)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Learn Java from the ground up — syntax, OOP pillars, collections, exception handling, and Java 8 essentials. Perfect for beginners.",
    progress: 0,
    sections: [
      { id: "getting-started", label: "Getting Started", topics: [
        { id: "intro",           title: "Introduction to Java",        done: false },
        { id: "setup",           title: "Setting Up Java Environment", done: false },
      ]},
      { id: "language-basics", label: "Language Basics", topics: [
        { id: "syntax",          title: "Basic Syntax",                done: false },
        { id: "io",              title: "Input and Output",            done: false },
      ]},
      { id: "control-flow", label: "Control Flow", topics: [
        { id: "control-stmts",   title: "Control Statements",         done: false },
      ]},
      { id: "core-concepts", label: "Core Concepts", topics: [
        { id: "arrays",          title: "Arrays",                     done: false },
        { id: "methods",         title: "Methods",                    done: false },
        { id: "oop-basics",      title: "OOP Basics",                 done: false },
      ]},
      { id: "oop-pillars", label: "OOP Pillars", topics: [
        { id: "encapsulation",   title: "Encapsulation",              done: false },
        { id: "inheritance",     title: "Inheritance",                done: false },
        { id: "polymorphism",    title: "Polymorphism",               done: false },
        { id: "abstraction",     title: "Abstraction",                done: false },
      ]},
      { id: "java-api", label: "Java API", topics: [
        { id: "strings",         title: "Strings",                    done: false },
        { id: "exceptions",      title: "Exception Handling",         done: false },
        { id: "collections",     title: "Collections Basics",         done: false },
      ]},
      { id: "advanced-basics", label: "Advanced Basics", topics: [
        { id: "packages",        title: "Packages",                   done: false },
        { id: "fileio",          title: "File Handling Basics",       done: false },
        { id: "threads",         title: "Multithreading Basics",      done: false },
        { id: "java8",           title: "Java 8 Basics",              done: false },
        { id: "jdbc",            title: "Basic JDBC",                 done: false },
      ]},
      { id: "practice-career", label: "Practice & Career", topics: [
        { id: "programs",        title: "Mini Practice Programs",     done: false },
        { id: "best-practices",  title: "Best Practices",             done: false },
        { id: "interview",       title: "Interview Basics",           done: false },
      ]},
    ]
  },
  {
    id: "java-core",
    title: "Core Java",
    category: "Java",
    difficulty: DIFFICULTY.INTERMEDIATE,
    topics: 104,
    icon: "☕",
    color: "from-orange-500 to-red-600",
    shadow: "rgba(239,68,68,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Deep-dive into Core Java — OOP, Collections, Multithreading, Java 8, JDBC, and more. From fundamentals to enterprise-ready skills.",
    progress: 0,
    sections: [
      { id: "oop-concepts", label: "1. OOP Concepts", topics: [
        { id: "oop-classes-objects",  title: "Classes and Objects",       done: false },
        { id: "oop-constructors",     title: "Constructors",              done: false },
        { id: "oop-this",             title: "this Keyword",              done: false },
        { id: "oop-static",           title: "static Keyword",            done: false },
        { id: "oop-final",            title: "final Keyword",             done: false },
        { id: "oop-encapsulation",    title: "Encapsulation",             done: false },
        { id: "oop-inheritance",      title: "Inheritance",               done: false },
        { id: "oop-polymorphism",     title: "Polymorphism",              done: false },
        { id: "oop-abstraction",      title: "Abstraction",               done: false },
        { id: "oop-interfaces",       title: "Interfaces",                done: false },
      ]},
      { id: "methods", label: "2. Methods in Java", topics: [
        { id: "method-declaration",   title: "Method Declaration",        done: false },
        { id: "method-overloading",   title: "Method Overloading",        done: false },
        { id: "method-overriding",    title: "Method Overriding",         done: false },
        { id: "varargs",              title: "Variable Arguments (Varargs)", done: false },
        { id: "recursion",            title: "Recursion",                 done: false },
      ]},
      { id: "strings", label: "3. Strings", topics: [
        { id: "str-class",            title: "String Class",              done: false },
        { id: "str-immutability",     title: "Immutable Strings",         done: false },
        { id: "str-methods",          title: "String Methods",            done: false },
        { id: "stringbuffer",         title: "StringBuffer",              done: false },
        { id: "stringbuilder",        title: "StringBuilder",             done: false },
        { id: "str-comparison",       title: "String vs StringBuffer vs StringBuilder", done: false },
        { id: "regex-basics",         title: "Regular Expressions",               done: false },
      ]},
      { id: "arrays", label: "4. Arrays", topics: [
        { id: "arr-1d",               title: "One-Dimensional Arrays",    done: false },
        { id: "arr-2d",               title: "Two-Dimensional Arrays",    done: false },
        { id: "arr-utility",          title: "Arrays Utility Class",      done: false },
      ]},
      { id: "exceptions", label: "5. Exception Handling", topics: [
        { id: "exc-hierarchy",        title: "Exception Hierarchy",       done: false },
        { id: "try-catch-finally",    title: "try-catch-finally",         done: false },
        { id: "throw-throws",         title: "throw and throws",          done: false },
        { id: "custom-exceptions",    title: "Custom Exceptions",         done: false },
        { id: "checked-unchecked",    title: "Checked vs Unchecked",      done: false },
      ]},
      { id: "packages", label: "6. Packages & Access Modifiers", topics: [
        { id: "pkg-creating",         title: "Creating Packages",         done: false },
        { id: "pkg-import",           title: "Import Statement",          done: false },
        { id: "pkg-user-defined",     title: "User-Defined Packages",     done: false },
        { id: "access-modifiers",     title: "public, private, protected, default", done: false },
      ]},
      { id: "wrapper-classes", label: "7. Wrapper Classes", topics: [
        { id: "autoboxing",           title: "Autoboxing and Unboxing",   done: false },
        { id: "wrapper-methods",      title: "Wrapper Class Methods",     done: false },
      ]},
      { id: "collections", label: "8. Collections Framework", topics: [
        { id: "coll-list",            title: "List Interface",            done: false },
        { id: "coll-arraylist",       title: "ArrayList",                 done: false },
        { id: "coll-linkedlist",      title: "LinkedList",                done: false },
        { id: "coll-vector-stack",    title: "Vector and Stack",          done: false },
        { id: "coll-set",             title: "Set Interface",             done: false },
        { id: "coll-hashset",         title: "HashSet",                   done: false },
        { id: "coll-linkedhashset",   title: "LinkedHashSet",             done: false },
        { id: "coll-treeset",         title: "TreeSet",                   done: false },
        { id: "coll-queue",           title: "Queue Interface",           done: false },
        { id: "coll-priorityqueue",   title: "PriorityQueue",             done: false },
        { id: "coll-deque",           title: "Deque",                     done: false },
        { id: "coll-map",             title: "Map Interface",             done: false },
        { id: "coll-hashmap",         title: "HashMap",                   done: false },
        { id: "coll-linkedhashmap",   title: "LinkedHashMap",             done: false },
        { id: "coll-treemap",         title: "TreeMap",                   done: false },
        { id: "coll-hashtable",       title: "Hashtable",                 done: false },
        { id: "coll-iterator",        title: "Iterator",                  done: false },
        { id: "coll-listiterator",    title: "ListIterator",              done: false },
        { id: "comparable-comparator",title: "Comparable and Comparator", done: false },
      ]},
      { id: "generics", label: "9. Generics", topics: [
        { id: "gen-classes",          title: "Generic Classes",           done: false },
        { id: "gen-methods",          title: "Generic Methods",           done: false },
        { id: "gen-type-safety",      title: "Type Safety and Wildcards", done: false },
      ]},
      { id: "multithreading", label: "10. Multithreading", topics: [
        { id: "thread-class",         title: "Thread Class",              done: false },
        { id: "runnable-interface",   title: "Runnable Interface",        done: false },
        { id: "thread-lifecycle",     title: "Thread Lifecycle",          done: false },
        { id: "synchronization",      title: "Synchronization",           done: false },
        { id: "inter-thread",         title: "Inter-Thread Communication",done: false },
        { id: "deadlock",             title: "Deadlock",                  done: false },
      ]},
      { id: "file-handling", label: "11. File Handling", topics: [
        { id: "file-class",           title: "File Class",                done: false },
        { id: "filereader-writer",    title: "FileReader and FileWriter",  done: false },
        { id: "buffered-io",          title: "BufferedReader and BufferedWriter", done: false },
        { id: "serialization",        title: "Serialization",             done: false },
        { id: "deserialization",      title: "Deserialization",           done: false },
      ]},
      { id: "io-streams", label: "12. Java I/O Streams", topics: [
        { id: "byte-streams",         title: "Byte Streams",              done: false },
        { id: "char-streams",         title: "Character Streams",         done: false },
        { id: "inputstream-outputstream", title: "InputStream and OutputStream", done: false },
        { id: "reader-writer",        title: "Reader and Writer",         done: false },
      ]},
      { id: "inner-classes", label: "13. Inner Classes", topics: [
        { id: "member-inner",         title: "Member Inner Class",        done: false },
        { id: "static-nested",        title: "Static Nested Class",       done: false },
        { id: "anonymous-inner",      title: "Anonymous Inner Class",     done: false },
        { id: "local-inner",          title: "Local Inner Class",         done: false },
      ]},
      { id: "enums-annotations", label: "14. Enum and Annotations", topics: [
        { id: "enum-basics",          title: "Enum Basics",               done: false },
        { id: "builtin-annotations",  title: "Built-in Annotations",      done: false },
        { id: "custom-annotations",   title: "Custom Annotations",        done: false },
      ]},
      { id: "java8-features", label: "15. Java 8 Features", topics: [
        { id: "lambda",               title: "Lambda Expressions",        done: false },
        { id: "functional-interfaces",title: "Functional Interfaces",     done: false },
        { id: "stream-api",           title: "Stream API",                done: false },
        { id: "method-references",    title: "Method References",         done: false },
        { id: "optional",             title: "Optional Class",            done: false },
        { id: "default-static-iface", title: "Default and Static Methods in Interface", done: false },
      ]},
      { id: "jdbc", label: "16. JDBC Basics", topics: [
        { id: "jdbc-architecture",    title: "JDBC Architecture",         done: false },
        { id: "jdbc-drivers",         title: "JDBC Drivers",              done: false },
        { id: "jdbc-connectivity",    title: "Database Connectivity",     done: false },
        { id: "jdbc-statement",       title: "Statement and PreparedStatement", done: false },
        { id: "jdbc-resultset",       title: "ResultSet",                 done: false },
      ]},
      { id: "memory", label: "17. Memory Management", topics: [
        { id: "heap-stack",           title: "Heap and Stack Memory",     done: false },
        { id: "garbage-collection",   title: "Garbage Collection",        done: false },
        { id: "finalize-method",      title: "finalize Method",           done: false },
      ]},
      { id: "important-classes", label: "18. Important Java Classes", topics: [
        { id: "object-class",         title: "Object Class",              done: false },
        { id: "math-class",           title: "Math Class",                done: false },
        { id: "system-class",         title: "System Class",              done: false },
        { id: "runtime-class",        title: "Runtime Class",             done: false },
        { id: "date-time-api",        title: "Date and Time API",         done: false },
      ]},
      { id: "interview-topics", label: "19. Common Interview Topics", topics: [
        { id: "iv-str-vs-builder",    title: "String vs StringBuffer vs StringBuilder", done: false },
        { id: "iv-list-vs-linked",    title: "ArrayList vs LinkedList",   done: false },
        { id: "iv-hashmap-internal",  title: "HashMap Internal Working",  done: false },
        { id: "iv-exceptions",        title: "Exception Handling Concepts", done: false },
        { id: "iv-thread-runnable",   title: "Thread vs Runnable",        done: false },
        { id: "iv-equals",            title: "== vs equals()",            done: false },
        { id: "iv-final-finally",     title: "final, finally, finalize",  done: false },
      ]},
    ]
  },
  {
    id: "java-advanced",
    title: "Advanced Java",
    category: "Java",
    difficulty: DIFFICULTY.ADVANCED,
    topics: 142,
    icon: "☕",
    color: "from-red-600 to-rose-700",
    shadow: "rgba(220,38,38,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Enterprise Java — Servlets, JSP, Hibernate, Spring Boot, REST APIs, Microservices, Design Patterns, and interview prep.",
    progress: 0,
    sections: [
      { id: "adv-jdbc", label: "1. Advanced JDBC", topics: [
        { id: "jdbc-arch",          title: "JDBC Architecture",            done: false },
        { id: "driver-types",       title: "Driver Types",                 done: false },
        { id: "connection-pooling", title: "Connection Pooling",           done: false },
        { id: "prepared-stmt",      title: "PreparedStatement",            done: false },
        { id: "callable-stmt",      title: "CallableStatement",            done: false },
        { id: "batch-processing",   title: "Batch Processing",             done: false },
        { id: "transaction-mgmt",   title: "Transaction Management",       done: false },
        { id: "resultset-types",    title: "ResultSet Types",              done: false },
        { id: "rowset",             title: "RowSet",                       done: false },
      ]},
      { id: "servlets", label: "2. Servlets", topics: [
        { id: "servlet-intro",      title: "Introduction to Servlets",     done: false },
        { id: "servlet-lifecycle",  title: "Servlet Lifecycle",            done: false },
        { id: "generic-servlet",    title: "GenericServlet",               done: false },
        { id: "http-servlet",       title: "HttpServlet",                  done: false },
        { id: "servlet-config",     title: "Servlet Config and Context",   done: false },
        { id: "request-response",   title: "Request and Response Objects", done: false },
        { id: "servlet-session",    title: "Session Management",           done: false },
        { id: "servlet-cookies",    title: "Cookies",                      done: false },
        { id: "url-rewriting",      title: "URL Rewriting",                done: false },
        { id: "hidden-fields",      title: "Hidden Form Fields",           done: false },
        { id: "filters",            title: "Filters",                      done: false },
        { id: "listeners",          title: "Listeners",                    done: false },
      ]},
      { id: "jsp", label: "3. JavaServer Pages (JSP)", topics: [
        { id: "jsp-lifecycle",      title: "JSP Lifecycle",                done: false },
        { id: "jsp-directives",     title: "JSP Directives",               done: false },
        { id: "jsp-scripting",      title: "JSP Scripting Elements",       done: false },
        { id: "jsp-implicit",       title: "JSP Implicit Objects",         done: false },
        { id: "jsp-actions",        title: "JSP Standard Actions",         done: false },
        { id: "expression-lang",    title: "Expression Language (EL)",     done: false },
        { id: "jstl",               title: "JSTL",                         done: false },
        { id: "custom-tags",        title: "Custom Tags",                  done: false },
      ]},
      { id: "session-mgmt", label: "4. Session Management", topics: [
        { id: "sm-cookies",         title: "Cookies",                      done: false },
        { id: "http-session",       title: "HttpSession",                  done: false },
        { id: "sm-url-rewriting",   title: "URL Rewriting",                done: false },
        { id: "hidden-form-fields", title: "Hidden Fields",                done: false },
      ]},
      { id: "mvc-arch", label: "5. MVC Architecture", topics: [
        { id: "mvc-pattern",        title: "Model View Controller Pattern", done: false },
        { id: "mvc-flow",           title: "MVC Flow",                     done: false },
        { id: "mvc-servlet-jsp",    title: "MVC with Servlet and JSP",     done: false },
      ]},
      { id: "javabeans", label: "6. JavaBeans", topics: [
        { id: "bean-properties",    title: "Bean Properties",              done: false },
        { id: "bean-getset",        title: "Getter and Setter Methods",    done: false },
        { id: "bean-lifecycle",     title: "Bean Lifecycle",               done: false },
        { id: "beans-in-jsp",       title: "Using JavaBeans in JSP",       done: false },
      ]},
      { id: "orm", label: "7. ORM Framework Basics", topics: [
        { id: "orm-intro",          title: "Introduction to ORM",          done: false },
        { id: "hibernate-arch",     title: "Hibernate Architecture",       done: false },
        { id: "hibernate-config",   title: "Hibernate Configuration",      done: false },
        { id: "session-factory",    title: "SessionFactory and Session",   done: false },
        { id: "hibernate-crud",     title: "CRUD Operations",              done: false },
        { id: "hql",                title: "HQL",                          done: false },
        { id: "criteria-api",       title: "Criteria API",                 done: false },
        { id: "hibernate-annot",    title: "Hibernate Annotations",        done: false },
        { id: "mapping-types",      title: "Mapping Types",                done: false },
        { id: "hibernate-caching",  title: "Caching",                      done: false },
      ]},
      { id: "spring-basics", label: "8. Spring Framework Basics", topics: [
        { id: "spring-intro",       title: "Introduction to Spring",       done: false },
        { id: "spring-arch",        title: "Spring Architecture",          done: false },
        { id: "ioc-container",      title: "IOC Container",                done: false },
        { id: "dependency-inj",     title: "Dependency Injection",         done: false },
        { id: "spring-bean-lc",     title: "Bean Lifecycle",               done: false },
        { id: "spring-config",      title: "Spring Configuration",         done: false },
        { id: "spring-annot",       title: "Spring Annotations",           done: false },
        { id: "spring-modules",     title: "Spring Modules",               done: false },
      ]},
      { id: "spring-boot-adv", label: "9. Spring Boot", topics: [
        { id: "sb-intro",           title: "Introduction to Spring Boot",  done: false },
        { id: "sb-arch",            title: "Spring Boot Architecture",     done: false },
        { id: "sb-starters",        title: "Starter Dependencies",         done: false },
        { id: "sb-autoconfig",      title: "Auto Configuration",           done: false },
        { id: "sb-properties",      title: "application.properties",       done: false },
        { id: "sb-rest",            title: "REST API Development",         done: false },
        { id: "sb-crud",            title: "CRUD Operations",              done: false },
        { id: "sb-exception",       title: "Exception Handling",           done: false },
        { id: "sb-validation",      title: "Validation",                   done: false },
        { id: "sb-database",        title: "Spring Boot with Database",    done: false },
      ]},
      { id: "rest-ws", label: "10. RESTful Web Services", topics: [
        { id: "rest-arch",          title: "REST Architecture",            done: false },
        { id: "http-methods",       title: "HTTP Methods",                 done: false },
        { id: "rest-api-dev",       title: "REST API Development",         done: false },
        { id: "json-xml",           title: "JSON and XML",                 done: false },
        { id: "rest-controllers",   title: "REST Controllers",             done: false },
        { id: "request-mapping",    title: "Request Mapping",              done: false },
        { id: "path-variables",     title: "Path Variables",               done: false },
        { id: "query-params",       title: "Query Parameters",             done: false },
        { id: "api-testing",        title: "API Testing",                  done: false },
      ]},
      { id: "microservices", label: "11. Microservices Basics", topics: [
        { id: "ms-intro",           title: "Introduction to Microservices", done: false },
        { id: "monolith-vs-ms",     title: "Monolith vs Microservices",    done: false },
        { id: "service-comm",       title: "Service Communication",        done: false },
        { id: "api-gateway",        title: "API Gateway",                  done: false },
        { id: "service-discovery",  title: "Service Discovery",            done: false },
        { id: "load-balancing",     title: "Load Balancing",               done: false },
      ]},
      { id: "maven", label: "12. Maven", topics: [
        { id: "maven-intro",        title: "Introduction to Maven",        done: false },
        { id: "maven-lifecycle",    title: "Maven Lifecycle",              done: false },
        { id: "pom-xml",            title: "pom.xml",                      done: false },
        { id: "maven-deps",         title: "Dependencies",                 done: false },
        { id: "maven-plugins",      title: "Plugins",                      done: false },
        { id: "build-mgmt",         title: "Build Management",             done: false },
      ]},
      { id: "logging", label: "13. Logging Frameworks", topics: [
        { id: "log4j",              title: "Log4j",                        done: false },
        { id: "slf4j",              title: "SLF4J",                        done: false },
        { id: "logging-levels",     title: "Logging Levels",               done: false },
        { id: "logging-config",     title: "Logging Configuration",        done: false },
      ]},
      { id: "testing", label: "14. Testing Frameworks", topics: [
        { id: "junit",              title: "JUnit",                        done: false },
        { id: "test-cases",         title: "Test Cases",                   done: false },
        { id: "assertions",         title: "Assertions",                   done: false },
        { id: "mockito",            title: "Mockito Basics",               done: false },
        { id: "unit-testing",       title: "Unit Testing",                 done: false },
        { id: "integration-testing",title: "Integration Testing",          done: false },
      ]},
      { id: "security", label: "15. Java Security Basics", topics: [
        { id: "authentication",     title: "Authentication",               done: false },
        { id: "authorization",      title: "Authorization",                done: false },
        { id: "encryption",         title: "Encryption Basics",            done: false },
        { id: "secure-coding",      title: "Secure Coding Practices",      done: false },
      ]},
      { id: "web-services", label: "16. Web Services", topics: [
        { id: "soap-ws",            title: "SOAP Web Services",            done: false },
        { id: "rest-ws-intro",      title: "REST Web Services",            done: false },
        { id: "wsdl",               title: "WSDL Basics",                  done: false },
        { id: "json-processing",    title: "JSON Processing",              done: false },
      ]},
      { id: "adv-features", label: "17. Advanced Java Features", topics: [
        { id: "reflection",         title: "Reflection API",               done: false },
        { id: "annotations-adv",    title: "Annotations (Advanced)",       done: false },
        { id: "serialization-adv",  title: "Serialization",                done: false },
        { id: "deserialization-adv",title: "Deserialization",               done: false },
        { id: "networking",         title: "Networking Basics",            done: false },
        { id: "socket-programming", title: "Socket Programming",           done: false },
        { id: "rmi",                title: "RMI Basics",                   done: false },
      ]},
      { id: "design-patterns", label: "18. Design Patterns", topics: [
        { id: "singleton",          title: "Singleton Pattern",            done: false },
        { id: "factory",            title: "Factory Pattern",              done: false },
        { id: "builder-pattern",    title: "Builder Pattern",              done: false },
        { id: "dao-pattern",        title: "DAO Pattern",                  done: false },
        { id: "mvc-dp",             title: "MVC Pattern",                  done: false },
      ]},
      { id: "deployment", label: "19. Deployment Concepts", topics: [
        { id: "war-jar",            title: "WAR and JAR Files",            done: false },
        { id: "tomcat",             title: "Apache Tomcat",                done: false },
        { id: "app-deployment",     title: "Application Deployment",       done: false },
        { id: "env-config",         title: "Environment Configuration",    done: false },
      ]},
      { id: "interview-adv", label: "20. Interview Topics", topics: [
        { id: "iv-servlet-vs-jsp",  title: "Servlet vs JSP",               done: false },
        { id: "iv-hibernate-jdbc",  title: "Hibernate vs JDBC",            done: false },
        { id: "iv-spring-vs-boot",  title: "Spring vs Spring Boot",        done: false },
        { id: "iv-rest-vs-soap",    title: "REST vs SOAP",                 done: false },
        { id: "iv-di",              title: "Dependency Injection",         done: false },
        { id: "iv-ioc",             title: "IOC Container",                done: false },
        { id: "iv-session-cookies", title: "Session vs Cookies",           done: false },
        { id: "iv-get-vs-post",     title: "GET vs POST",                  done: false },
        { id: "iv-microservices",   title: "Microservices Concepts",       done: false },
      ]},
    ]
  },
  {
    id: "spring-boot-basics",
    title: "Spring Boot Basics",
    category: "Spring Boot",
    difficulty: DIFFICULTY.BEGINNER,
    topics: 40,
    icon: "🌱",
    color: "from-green-400 to-emerald-500",
    shadow: "rgba(52,211,153,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Start your Spring Boot journey — setup, annotations, REST APIs, database integration, and basic testing. Perfect for beginners.",
    progress: 0,
    sections: [
      { id: "sb-basics-intro", label: "1. Introduction to Spring Boot", topics: [
        { id: "what-is-spring-boot",   title: "What is Spring Boot?",              done: false },
        { id: "sb-features",           title: "Features of Spring Boot",           done: false },
        { id: "sb-advantages",         title: "Advantages of Spring Boot",         done: false },
        { id: "spring-vs-spring-boot", title: "Spring vs Spring Boot",             done: false },
        { id: "sb-architecture",       title: "Spring Boot Architecture",          done: false },
      ]},
      { id: "sb-setup", label: "2. Environment Setup", topics: [
        { id: "installing-java",       title: "Installing Java",                   done: false },
        { id: "installing-maven",      title: "Installing Maven",                  done: false },
        { id: "installing-ide",        title: "Installing STS / IntelliJ",         done: false },
        { id: "first-project",         title: "Creating First Spring Boot Project",done: false },
      ]},
      { id: "sb-project-structure", label: "3. Project Structure", topics: [
        { id: "src-main-java",         title: "src/main/java",                     done: false },
        { id: "src-main-resources",    title: "src/main/resources",                done: false },
        { id: "pom-xml",               title: "pom.xml",                           done: false },
        { id: "app-properties",        title: "application.properties",            done: false },
      ]},
      { id: "sb-dependency-mgmt", label: "4. Dependency Management", topics: [
        { id: "starter-deps",          title: "Starter Dependencies",              done: false },
        { id: "maven-deps",            title: "Maven Dependencies",                done: false },
        { id: "spring-initializr",     title: "Spring Initializr",                done: false },
      ]},
      { id: "sb-annotations", label: "5. Spring Boot Annotations", topics: [
        { id: "springbootapplication", title: "@SpringBootApplication",            done: false },
        { id: "controller-annotation", title: "@Controller",                       done: false },
        { id: "restcontroller-annotation", title: "@RestController",               done: false },
        { id: "autowired-annotation",  title: "@Autowired",                        done: false },
        { id: "component-annotation",  title: "@Component",                        done: false },
        { id: "service-annotation",    title: "@Service",                          done: false },
        { id: "repository-annotation", title: "@Repository",                       done: false },
      ]},
      { id: "sb-rest-basics", label: "6. REST API Basics", topics: [
        { id: "get-api",               title: "GET API",                           done: false },
        { id: "post-api",              title: "POST API",                          done: false },
        { id: "put-api",               title: "PUT API",                           done: false },
        { id: "delete-api",            title: "DELETE API",                        done: false },
        { id: "request-mapping",       title: "Request Mapping",                   done: false },
      ]},
      { id: "sb-configuration", label: "7. Configuration", topics: [
        { id: "app-properties-config", title: "application.properties",            done: false },
        { id: "app-yml",               title: "application.yml",                   done: false },
        { id: "sb-profiles",           title: "Profiles",                          done: false },
      ]},
      { id: "sb-database", label: "8. Database Basics", topics: [
        { id: "connecting-mysql",      title: "Connecting MySQL",                  done: false },
        { id: "jpa-basics",            title: "JPA Basics",                        done: false },
        { id: "crud-operations",       title: "CRUD Operations",                   done: false },
      ]},
      { id: "sb-exception", label: "9. Exception Handling", topics: [
        { id: "try-catch",             title: "try-catch",                         done: false },
        { id: "global-exception",      title: "Global Exception Handling",         done: false },
        { id: "custom-exceptions",     title: "Custom Exceptions",                 done: false },
      ]},
      { id: "sb-running-testing", label: "10. Running and Testing", topics: [
        { id: "running-app",           title: "Running Application",               done: false },
        { id: "postman-testing",       title: "Postman Testing",                   done: false },
        { id: "basic-unit-testing",    title: "Basic Unit Testing",                done: false },
      ]},
    ]
  },
  {
    id: "spring-boot-core",
    title: "Spring Boot Core",
    category: "Spring Boot",
    difficulty: DIFFICULTY.INTERMEDIATE,
    topics: 33,
    icon: "🌿",
    color: "from-emerald-500 to-teal-600",
    shadow: "rgba(20,184,166,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Go deeper — IOC, Spring Data JPA, RESTful services, security basics, JUnit & Mockito testing, and file handling.",
    progress: 0,
    sections: [
      { id: "sbc-spring-core", label: "1. Spring Core Concepts", topics: [
        { id: "ioc-container",         title: "IOC Container",                     done: false },
        { id: "dependency-injection",  title: "Dependency Injection",              done: false },
        { id: "bean-lifecycle",        title: "Bean Lifecycle",                    done: false },
        { id: "bean-scopes",           title: "Bean Scopes",                       done: false },
      ]},
      { id: "sbc-internal-arch", label: "2. Spring Boot Internal Architecture", topics: [
        { id: "auto-configuration",    title: "Auto Configuration",                done: false },
        { id: "starter-projects",      title: "Starter Projects",                  done: false },
        { id: "embedded-servers",      title: "Embedded Servers",                  done: false },
        { id: "dispatcher-servlet",    title: "DispatcherServlet",                 done: false },
      ]},
      { id: "sbc-data-jpa", label: "3. Spring Data JPA", topics: [
        { id: "entity-mapping",        title: "Entity Mapping",                    done: false },
        { id: "repositories",          title: "Repositories",                      done: false },
        { id: "jpql",                  title: "JPQL",                              done: false },
        { id: "pagination-sorting",    title: "Pagination and Sorting",            done: false },
        { id: "relationships-mapping", title: "Relationships Mapping",             done: false },
      ]},
      { id: "sbc-restful", label: "4. RESTful Services", topics: [
        { id: "rest-principles",       title: "REST Principles",                   done: false },
        { id: "response-entity",       title: "ResponseEntity",                    done: false },
        { id: "path-variables",        title: "Path Variables",                    done: false },
        { id: "request-parameters",    title: "Request Parameters",                done: false },
        { id: "validation",            title: "Validation",                        done: false },
      ]},
      { id: "sbc-security", label: "5. Spring Security Basics", topics: [
        { id: "authentication",        title: "Authentication",                    done: false },
        { id: "authorization",         title: "Authorization",                     done: false },
        { id: "basic-security-config", title: "Basic Security Configuration",      done: false },
      ]},
      { id: "sbc-logging", label: "6. Logging", topics: [
        { id: "slf4j",                 title: "SLF4J",                             done: false },
        { id: "logback",               title: "Logback",                           done: false },
        { id: "logging-levels",        title: "Logging Levels",                    done: false },
      ]},
      { id: "sbc-profiles", label: "7. Spring Boot Profiles", topics: [
        { id: "dev-test-prod-profiles",title: "Dev, Test, Prod Profiles",          done: false },
        { id: "env-config",            title: "Environment Configuration",         done: false },
      ]},
      { id: "sbc-testing", label: "8. Testing", topics: [
        { id: "junit5",                title: "JUnit 5",                           done: false },
        { id: "mockito",               title: "Mockito",                           done: false },
        { id: "integration-testing",   title: "Integration Testing",               done: false },
      ]},
      { id: "sbc-file-handling", label: "9. File Handling", topics: [
        { id: "file-upload",           title: "File Upload",                       done: false },
        { id: "file-download",         title: "File Download",                     done: false },
      ]},
      { id: "sbc-exception-handling", label: "10. Exception Handling", topics: [
        { id: "controller-advice",     title: "@ControllerAdvice",                 done: false },
        { id: "exception-handler",     title: "@ExceptionHandler",                 done: false },
      ]},
    ]
  },
  {
    id: "spring-boot-advanced",
    title: "Spring Boot Advanced",
    category: "Spring Boot",
    difficulty: DIFFICULTY.ADVANCED,
    topics: 44,
    icon: "🌲",
    color: "from-teal-500 to-cyan-600",
    shadow: "rgba(6,182,212,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Master enterprise Spring Boot — Microservices, Spring Cloud, JWT, Advanced JPA, Kafka, Docker, Reactive Programming, and Design Patterns.",
    progress: 0,
    sections: [
      { id: "sba-microservices", label: "1. Microservices", topics: [
        { id: "microservices-intro",      title: "Introduction to Microservices",  done: false },
        { id: "monolithic-vs-ms",         title: "Monolithic vs Microservices",    done: false },
        { id: "service-communication",    title: "Service Communication",          done: false },
        { id: "api-gateway",              title: "API Gateway",                    done: false },
        { id: "service-discovery",        title: "Service Discovery",              done: false },
      ]},
      { id: "sba-spring-cloud", label: "2. Spring Cloud", topics: [
        { id: "eureka-server",            title: "Eureka Server",                  done: false },
        { id: "config-server",            title: "Config Server",                  done: false },
        { id: "feign-client",             title: "Feign Client",                   done: false },
        { id: "gateway-api",              title: "Gateway API",                    done: false },
      ]},
      { id: "sba-security", label: "3. Security Advanced", topics: [
        { id: "jwt-authentication",       title: "JWT Authentication",             done: false },
        { id: "oauth2",                   title: "OAuth2",                         done: false },
        { id: "rbac",                     title: "Role-Based Access Control",      done: false },
        { id: "security-filters",         title: "Spring Security Filters",        done: false },
      ]},
      { id: "sba-advanced-jpa", label: "4. Advanced JPA & Hibernate", topics: [
        { id: "lazy-eager-loading",       title: "Lazy vs Eager Loading",          done: false },
        { id: "caching",                  title: "Caching",                        done: false },
        { id: "transactions",             title: "Transactions",                   done: false },
        { id: "criteria-api",             title: "Criteria API",                   done: false },
        { id: "native-queries",           title: "Native Queries",                 done: false },
      ]},
      { id: "sba-messaging", label: "5. Messaging Systems", topics: [
        { id: "kafka-basics",             title: "Kafka Basics",                   done: false },
        { id: "rabbitmq-basics",          title: "RabbitMQ Basics",                done: false },
        { id: "event-driven-arch",        title: "Event-Driven Architecture",      done: false },
      ]},
      { id: "sba-docker", label: "6. Docker & Deployment", topics: [
        { id: "dockerizing-spring-boot",  title: "Dockerizing Spring Boot App",    done: false },
        { id: "docker-compose",           title: "Docker Compose",                 done: false },
        { id: "cicd-basics",              title: "CI/CD Basics",                   done: false },
        { id: "deployment-cloud",         title: "Deployment to Cloud",            done: false },
      ]},
      { id: "sba-performance", label: "7. Performance Optimization", topics: [
        { id: "caching-perf",             title: "Caching",                        done: false },
        { id: "async-processing",         title: "Async Processing",               done: false },
        { id: "scheduling",               title: "Scheduling",                     done: false },
        { id: "thread-pooling",           title: "Thread Pooling",                 done: false },
      ]},
      { id: "sba-monitoring", label: "8. Monitoring & Logging", topics: [
        { id: "actuator",                 title: "Spring Boot Actuator",           done: false },
        { id: "prometheus",               title: "Prometheus",                     done: false },
        { id: "grafana",                  title: "Grafana",                        done: false },
        { id: "centralized-logging",      title: "Centralized Logging",            done: false },
      ]},
      { id: "sba-api-docs", label: "9. API Documentation", topics: [
        { id: "swagger-openapi",          title: "Swagger/OpenAPI",                done: false },
        { id: "api-versioning",           title: "API Versioning",                 done: false },
      ]},
      { id: "sba-testing-adv", label: "10. Testing Advanced", topics: [
        { id: "testcontainers",           title: "TestContainers",                 done: false },
        { id: "performance-testing",      title: "Performance Testing",            done: false },
        { id: "api-testing-adv",          title: "API Testing",                    done: false },
      ]},
      { id: "sba-reactive", label: "11. Reactive Programming", topics: [
        { id: "spring-webflux",           title: "Spring WebFlux",                 done: false },
        { id: "mono-flux",                title: "Mono and Flux",                  done: false },
      ]},
      { id: "sba-design-patterns", label: "12. Design Patterns", topics: [
        { id: "singleton-dp",             title: "Singleton",                      done: false },
        { id: "factory-dp",              title: "Factory",                         done: false },
        { id: "builder-dp",              title: "Builder",                         done: false },
        { id: "circuit-breaker",          title: "Circuit Breaker Pattern",        done: false },
      ]},
    ]
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    category: "DSA",
    difficulty: DIFFICULTY.INTERMEDIATE,
    topics: 55,
    icon: "🔢",
    color: "from-violet-500 to-purple-600",
    shadow: "rgba(168,85,247,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Master DSA for cracking FAANG interviews. Arrays to Dynamic Programming.",
    progress: 0,
    sections: [
      { id: "basics", label: "Basics",
        topics: [
          { id: "arrays",       title: "Arrays",                   done: false },
          { id: "linked-list",  title: "Linked Lists",             done: false },
          { id: "stacks",       title: "Stacks",                   done: false },
          { id: "queues",       title: "Queues",                   done: false },
          { id: "hashing",      title: "Hashing",                  done: false },
        ]
      },
      { id: "trees", label: "Trees & Graphs",
        topics: [
          { id: "bst",          title: "Binary Search Trees",      done: false },
          { id: "heaps",        title: "Heaps",                    done: false },
          { id: "graphs",       title: "Graph Theory",             done: false },
          { id: "bfs-dfs",      title: "BFS & DFS",                done: false },
        ]
      },
      { id: "algorithms", label: "Algorithms",
        topics: [
          { id: "sorting",      title: "Sorting Algorithms",       done: false },
          { id: "searching",    title: "Searching Algorithms",     done: false },
          { id: "dp",           title: "Dynamic Programming",      done: false },
          { id: "greedy",       title: "Greedy Algorithms",        done: false },
          { id: "divide",       title: "Divide & Conquer",         done: false },
        ]
      }
    ]
  },
  {
    id: "sql",
    title: "SQL & Databases",
    category: "SQL",
    difficulty: DIFFICULTY.BEGINNER,
    topics: 44,
    icon: "🗄️",
    color: "from-blue-500 to-cyan-600",
    shadow: "rgba(6,182,212,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Master SQL from scratch — databases, queries, joins, normalization, stored procedures, window functions, and performance optimization.",
    progress: 0,
    sections: [
      { id: "basics", label: "SQL Basics", topics: [
        { id: "intro-databases",   title: "Introduction to Databases",  done: false },
        { id: "db-fundamentals",   title: "Database Fundamentals",      done: false },
        { id: "db-components",     title: "Database Components",        done: false },
        { id: "sql-keys",          title: "Keys in SQL",                done: false },
        { id: "db-relationships",  title: "Database Relationships",     done: false },
        { id: "sql-intro",         title: "SQL Introduction",           done: false },
        { id: "sql-setup",         title: "SQL Environment Setup",      done: false },
        { id: "sql-datatypes",     title: "SQL Data Types",             done: false },
        { id: "ddl-commands",      title: "DDL Commands",               done: false },
        { id: "dml-commands",      title: "DML Commands",               done: false },
        { id: "filtering-data",    title: "Filtering Data",             done: false },
        { id: "sorting-limiting",  title: "Sorting & Limiting",         done: false },
        { id: "sql-constraints",   title: "SQL Constraints",            done: false },
      ]},
      { id: "core", label: "SQL Core", topics: [
        { id: "aggregate-functions", title: "Aggregate Functions",      done: false },
        { id: "grouping-data",       title: "Grouping Data",            done: false },
        { id: "string-functions",    title: "String Functions",         done: false },
        { id: "date-functions",      title: "Date Functions",           done: false },
        { id: "conditional-stmts",   title: "Conditional Statements",   done: false },
        { id: "sql-joins",           title: "SQL Joins",                done: false },
        { id: "subqueries",          title: "Subqueries",               done: false },
        { id: "exists-in",           title: "EXISTS & IN Operators",    done: false },
        { id: "views",               title: "Views",                    done: false },
        { id: "indexes",             title: "Indexes",                  done: false },
        { id: "transactions",        title: "Transactions",             done: false },
        { id: "db-design",           title: "Database Design",          done: false },
        { id: "normalization",       title: "Normalization",            done: false },
        { id: "stored-procedures",   title: "Stored Procedures",        done: false },
        { id: "sql-functions",       title: "User-Defined Functions",   done: false },
        { id: "triggers",            title: "Triggers",                 done: false },
      ]},
      { id: "advanced", label: "SQL Advanced", topics: [
        { id: "advanced-queries",    title: "Advanced SQL Queries",     done: false },
        { id: "window-functions",    title: "Window Functions",         done: false },
        { id: "cte",                 title: "Common Table Expressions", done: false },
        { id: "perf-optimization",   title: "Performance Optimization", done: false },
        { id: "tx-concurrency",      title: "Transactions & Concurrency", done: false },
        { id: "advanced-indexing",   title: "Advanced Indexing",        done: false },
        { id: "db-security",         title: "Database Security",        done: false },
        { id: "backup-recovery",     title: "Backup & Recovery",        done: false },
        { id: "partitioning",        title: "Partitioning",             done: false },
        { id: "db-optimization",     title: "Database Optimization",    done: false },
        { id: "nosql-awareness",     title: "NoSQL Awareness",          done: false },
        { id: "cloud-databases",     title: "Cloud Databases",          done: false },
        { id: "sql-backend",         title: "SQL with Backend",         done: false },
        { id: "realtime-projects",   title: "Real-Time Projects",       done: false },
        { id: "interview-prep-sql",  title: "Interview Preparation",    done: false },
      ]},
    ]
  },
  {
    id: "mssql",
    title: "Microsoft SQL Server",
    category: "MSSQL",
    difficulty: DIFFICULTY.INTERMEDIATE,
    topics: 12,
    icon: "🪟",
    color: "from-blue-600 to-blue-800",
    shadow: "rgba(37,99,235,0.35)",
    features: ["Code", "Diagrams", "Practice"],
    description: "SQL Server from architecture to T-SQL, stored procedures, execution plans, replication, and enterprise administration.",
    progress: 0,
    sections: [
      { id: "basics", label: "MSSQL Basics", topics: [
        { id: "mssql-intro",      title: "Introduction to SQL Server",   done: false },
        { id: "mssql-objects",    title: "SQL Server Database Objects",  done: false },
        { id: "mssql-datatypes",  title: "SQL Server Data Types",        done: false },
        { id: "mssql-queries",    title: "T-SQL Queries (CRUD)",         done: false },
      ]},
      { id: "core", label: "MSSQL Core", topics: [
        { id: "mssql-joins",      title: "SQL Server Joins",             done: false },
        { id: "mssql-advanced",   title: "Advanced T-SQL Concepts",      done: false },
        { id: "mssql-sprocs",     title: "Stored Procedures & Functions",done: false },
        { id: "mssql-indexes",    title: "Indexing & Execution Plans",   done: false },
      ]},
      { id: "advanced", label: "MSSQL Advanced", topics: [
        { id: "mssql-admin",      title: "SQL Server Administration",    done: false },
        { id: "mssql-security",   title: "Security & Roles",             done: false },
        { id: "mssql-backup",     title: "Backup & Restore",             done: false },
        { id: "mssql-projects",   title: "MSSQL Real-Time Projects",     done: false },
      ]},
    ]
  },
  {
    id: "postgresql",
    title: "PostgreSQL",
    category: "PostgreSQL",
    difficulty: DIFFICULTY.INTERMEDIATE,
    topics: 13,
    icon: "🐘",
    color: "from-indigo-500 to-blue-600",
    shadow: "rgba(99,102,241,0.35)",
    features: ["Code", "Diagrams", "Practice"],
    description: "PostgreSQL from architecture to JSONB, window functions, partitioning, full-text search, and production administration.",
    progress: 0,
    sections: [
      { id: "basics", label: "PostgreSQL Basics", topics: [
        { id: "psql-intro",        title: "Introduction to PostgreSQL",  done: false },
        { id: "psql-concepts",     title: "Database Concepts",           done: false },
        { id: "psql-datatypes",    title: "PostgreSQL Data Types",       done: false },
        { id: "psql-queries",      title: "CRUD & Basic Queries",        done: false },
      ]},
      { id: "core", label: "PostgreSQL Core", topics: [
        { id: "psql-joins",        title: "Joins & Subqueries",          done: false },
        { id: "psql-advanced",     title: "Advanced Features",           done: false },
        { id: "psql-window",       title: "Window Functions & CTE",      done: false },
        { id: "psql-jsonb",        title: "JSON & JSONB Operations",     done: false },
      ]},
      { id: "advanced", label: "PostgreSQL Advanced", topics: [
        { id: "psql-performance",  title: "Performance & Indexing",      done: false },
        { id: "psql-partitioning", title: "Partitioning & Optimization", done: false },
        { id: "psql-admin",        title: "Administration & Security",   done: false },
        { id: "psql-replication",  title: "Replication & Backup",        done: false },
        { id: "psql-projects",     title: "PostgreSQL Real-Time Projects",done: false },
      ]},
    ]
  },
  {
    id: "oracle",
    title: "Oracle SQL",
    category: "Oracle",
    difficulty: DIFFICULTY.ADVANCED,
    topics: 13,
    icon: "🔴",
    color: "from-red-500 to-orange-600",
    shadow: "rgba(239,68,68,0.35)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Oracle Database from SQL to PL/SQL, partitioning, flashback technology, and DBA essentials for enterprise environments.",
    progress: 0,
    sections: [
      { id: "basics", label: "Oracle Basics", topics: [
        { id: "oracle-intro",       title: "Introduction to Oracle DB",  done: false },
        { id: "oracle-objects",     title: "Oracle Database Objects",    done: false },
        { id: "oracle-datatypes",   title: "Oracle Data Types",          done: false },
        { id: "oracle-queries",     title: "Oracle SQL Queries",         done: false },
      ]},
      { id: "core", label: "Oracle Core", topics: [
        { id: "oracle-joins",       title: "Joins & Subqueries",         done: false },
        { id: "oracle-plsql",       title: "Oracle PL/SQL Basics",       done: false },
        { id: "oracle-cursors",     title: "Cursors & Procedures",       done: false },
        { id: "oracle-packages",    title: "Packages & Triggers",        done: false },
      ]},
      { id: "advanced", label: "Oracle Advanced", topics: [
        { id: "oracle-advanced",    title: "Advanced Oracle Features",   done: false },
        { id: "oracle-partitioning",title: "Partitioning & Optimization",done: false },
        { id: "oracle-dba",         title: "Oracle DBA Basics",          done: false },
        { id: "oracle-security",    title: "Security & User Management", done: false },
        { id: "oracle-projects",    title: "Oracle Real-Time Projects",  done: false },
      ]},
    ]
  },
  {
    id: "kafka",
    title: "Apache Kafka",
    category: "Kafka",
    difficulty: DIFFICULTY.ADVANCED,
    topics: 24,
    icon: "⚡",
    color: "from-yellow-500 to-orange-500",
    shadow: "rgba(245,158,11,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Real-time event streaming. Build scalable pub-sub systems.",
    progress: 0,
    sections: [
      { id: "basics", label: "Basics",
        topics: [
          { id: "intro-kafka",  title: "Kafka Introduction",       done: false },
          { id: "topics",       title: "Topics & Partitions",      done: false },
          { id: "producers",    title: "Producers",                done: false },
          { id: "consumers",    title: "Consumer Groups",          done: false },
        ]
      },
      { id: "core", label: "Core Concepts",
        topics: [
          { id: "brokers",      title: "Brokers & Replication",    done: false },
          { id: "streams",      title: "Kafka Streams",            done: false },
          { id: "connect",      title: "Kafka Connect",            done: false },
          { id: "schema",       title: "Schema Registry",          done: false },
        ]
      }
    ]
  },
  {
    id: "aws",
    title: "AWS Cloud",
    category: "AWS",
    difficulty: DIFFICULTY.INTERMEDIATE,
    topics: 40,
    icon: "☁️",
    color: "from-orange-400 to-amber-500",
    shadow: "rgba(251,146,60,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "AWS from EC2 to Lambda. Cloud architect essentials.",
    progress: 0,
    sections: [
      { id: "basics", label: "Basics",
        topics: [
          { id: "cloud-intro",  title: "Cloud Computing Intro",    done: false },
          { id: "ec2",          title: "EC2 — Virtual Servers",    done: false },
          { id: "s3",           title: "S3 — Object Storage",      done: false },
          { id: "vpc",          title: "VPC & Networking",         done: false },
        ]
      },
      { id: "services", label: "Core Services",
        topics: [
          { id: "rds",          title: "RDS — Managed Databases",  done: false },
          { id: "lambda",       title: "Lambda & Serverless",      done: false },
          { id: "iam",          title: "IAM — Security & Roles",   done: false },
          { id: "ecs",          title: "ECS & Fargate",            done: false },
          { id: "eks",          title: "EKS — Kubernetes on AWS",  done: false },
        ]
      }
    ]
  },
  {
    id: "kubernetes",
    title: "Kubernetes (K8s)",
    category: "K8s",
    difficulty: DIFFICULTY.ADVANCED,
    topics: 42,
    icon: "⚙️",
    color: "from-blue-600 to-indigo-600",
    shadow: "rgba(99,102,241,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Container orchestration mastery — from Pods to multi-cluster production deployments with Helm, RBAC, Istio, and GitOps.",
    progress: 0,
    sections: [
      { id: "basics", label: "Basics", topics: [
          { id: "intro-kubernetes",       title: "Introduction to Kubernetes",  done: false },
          { id: "container-fundamentals", title: "Container Fundamentals",      done: false },
          { id: "k8s-architecture",       title: "Kubernetes Architecture",     done: false },
          { id: "k8s-setup",              title: "Kubernetes Setup",            done: false },
          { id: "kubectl-commands",       title: "Basic kubectl Commands",      done: false },
          { id: "pods",                   title: "Pods",                        done: false },
          { id: "replicasets",            title: "ReplicaSets",                 done: false },
          { id: "deployments",            title: "Deployments",                 done: false },
          { id: "namespaces",             title: "Namespaces",                  done: false },
        ]
      },
      { id: "core", label: "Core", topics: [
          { id: "services",           title: "Services",               done: false },
          { id: "labels-selectors",   title: "Labels & Selectors",     done: false },
          { id: "configmaps",         title: "ConfigMaps",             done: false },
          { id: "secrets",            title: "Secrets",                done: false },
          { id: "volumes-storage",    title: "Volumes & Storage",      done: false },
          { id: "statefulsets",       title: "StatefulSets",           done: false },
          { id: "daemonsets",         title: "DaemonSets",             done: false },
          { id: "jobs-cronjobs",      title: "Jobs & CronJobs",        done: false },
          { id: "resource-management",title: "Resource Management",    done: false },
          { id: "health-checks",      title: "Health Checks",          done: false },
          { id: "networking-basics",  title: "Networking Basics",      done: false },
          { id: "ingress",            title: "Ingress",                done: false },
        ]
      },
      { id: "advanced", label: "Advanced", topics: [
          { id: "networking-advanced",      title: "Kubernetes Networking Advanced", done: false },
          { id: "k8s-security",             title: "Security",                       done: false },
          { id: "helm",                     title: "Helm",                           done: false },
          { id: "monitoring-logging",       title: "Monitoring & Logging",           done: false },
          { id: "autoscaling",              title: "Auto Scaling",                   done: false },
          { id: "advanced-scheduling",      title: "Advanced Scheduling",            done: false },
          { id: "cicd-kubernetes",          title: "CI/CD with Kubernetes",          done: false },
          { id: "service-mesh",             title: "Service Mesh",                   done: false },
          { id: "operators-crds",           title: "Operators & CRDs",              done: false },
          { id: "security-advanced",        title: "Kubernetes Security Advanced",   done: false },
          { id: "backup-disaster-recovery", title: "Backup & Disaster Recovery",     done: false },
          { id: "multi-cluster",            title: "Multi-Cluster Management",       done: false },
          { id: "cloud-kubernetes",         title: "Kubernetes on Cloud",            done: false },
          { id: "performance-optimization", title: "Performance Optimization",       done: false },
          { id: "troubleshooting",          title: "Troubleshooting",                done: false },
        ]
      },
      { id: "projects", label: "Projects", topics: [
          { id: "beginner-projects",    title: "Beginner Projects",    done: false },
          { id: "intermediate-projects",title: "Intermediate Projects",done: false },
          { id: "advanced-projects",    title: "Advanced Projects",    done: false },
        ]
      },
      { id: "interview-prep", label: "Interview Prep", topics: [
          { id: "interview-beginner",    title: "Beginner Interview Topics",    done: false },
          { id: "interview-intermediate",title: "Intermediate Interview Topics",done: false },
          { id: "interview-advanced",    title: "Advanced Interview Topics",    done: false },
        ]
      },
    ]
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    category: "AI Agents",
    difficulty: DIFFICULTY.ADVANCED,
    topics: 20,
    icon: "🤖",
    color: "from-pink-500 to-rose-600",
    shadow: "rgba(236,72,153,0.3)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Build autonomous AI agents with LangChain, RAG, and tool-calling.",
    progress: 0,
    sections: [
      { id: "basics", label: "Basics",
        topics: [
          { id: "llm-intro",    title: "LLMs & Prompting",         done: false },
          { id: "langchain",    title: "LangChain Framework",      done: false },
          { id: "rag",          title: "RAG — Retrieval Augmented Generation", done: false },
          { id: "tools",        title: "Tool Calling & Function Use", done: false },
        ]
      },
      { id: "advanced", label: "Advanced",
        topics: [
          { id: "agents",       title: "Autonomous Agents",        done: false },
          { id: "multi-agent",  title: "Multi-Agent Systems",      done: false },
          { id: "mcp",          title: "MCP — Model Context Protocol", done: false },
        ]
      }
    ]
  },

  /* ── Big Data Fundamentals ─────────────────────────────── */
  {
    id: "big-data-fundamentals",
    title: "Big Data Fundamentals",
    category: "Hadoop",
    difficulty: DIFFICULTY.BEGINNER,
    topics: 6,
    icon: "📊",
    color: "from-yellow-500 to-orange-500",
    shadow: "rgba(245,158,11,0.35)",
    features: ["Concepts", "Diagrams", "Practice"],
    description: "Understand Big Data principles — 3Vs/5Vs, distributed computing, batch vs streaming, and the Hadoop ecosystem.",
    progress: 0,
    sections: [
      { id: "basics", label: "Basics", topics: [
          { id: "intro-big-data",         title: "Introduction to Big Data",       done: false },
          { id: "distributed-computing",  title: "Distributed Computing Basics",   done: false },
          { id: "big-data-ecosystem",     title: "Big Data Ecosystem Overview",    done: false },
        ]
      },
      { id: "concepts", label: "Concepts", topics: [
          { id: "batch-vs-streaming",     title: "Batch vs Stream Processing",     done: false },
          { id: "storage-formats",        title: "Big Data Storage Formats",       done: false },
          { id: "data-pipelines",         title: "Data Pipeline Architecture",     done: false },
        ]
      },
    ]
  },

  /* ── Hadoop ──────────────────────────────────────────────── */
  {
    id: "hadoop",
    title: "Apache Hadoop",
    category: "Hadoop",
    difficulty: DIFFICULTY.INTERMEDIATE,
    topics: 9,
    icon: "🐘",
    color: "from-yellow-400 to-amber-600",
    shadow: "rgba(245,158,11,0.4)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Master Hadoop HDFS, YARN, and MapReduce — the foundation of all big data processing systems.",
    progress: 0,
    sections: [
      { id: "basics", label: "Basics", topics: [
          { id: "intro-hadoop",     title: "Introduction to Hadoop",   done: false },
          { id: "hdfs",             title: "HDFS Architecture",        done: false },
          { id: "hdfs-commands",    title: "HDFS Commands",            done: false },
          { id: "yarn",             title: "YARN",                     done: false },
          { id: "mapreduce",        title: "MapReduce",                done: false },
          { id: "hadoop-setup",     title: "Hadoop Installation",      done: false },
        ]
      },
      { id: "ui", label: "Hadoop UI", topics: [
          { id: "hdfs-ui",          title: "HDFS Web UI",              done: false },
          { id: "yarn-ui",          title: "YARN Web UI",              done: false },
        ]
      },
      { id: "advanced", label: "Advanced", topics: [
          { id: "hadoop-ecosystem", title: "Hadoop Ecosystem Tools",   done: false },
        ]
      },
    ]
  },

  /* ── Apache Hive ─────────────────────────────────────────── */
  {
    id: "hive",
    title: "Apache Hive",
    category: "Hadoop",
    difficulty: DIFFICULTY.INTERMEDIATE,
    topics: 9,
    icon: "🍯",
    color: "from-amber-400 to-yellow-600",
    shadow: "rgba(251,191,36,0.35)",
    features: ["Code", "Diagrams", "Practice"],
    description: "SQL-on-Hadoop with Apache Hive — HiveQL, tables, partitions, bucketing, and ORC optimization.",
    progress: 0,
    sections: [
      { id: "basics", label: "Basics", topics: [
          { id: "intro-hive",       title: "Introduction to Hive",    done: false },
          { id: "hive-architecture",title: "Hive Architecture",       done: false },
          { id: "hiveql",           title: "HiveQL Basics",           done: false },
          { id: "hive-tables",      title: "Databases & Tables",      done: false },
          { id: "hive-commands",    title: "Hive Commands",           done: false },
        ]
      },
      { id: "core", label: "Core", topics: [
          { id: "partitioning",     title: "Partitioning",            done: false },
          { id: "bucketing",        title: "Bucketing",               done: false },
          { id: "hive-optimization",title: "Hive Optimization",       done: false },
        ]
      },
      { id: "ui", label: "Hive UI", topics: [
          { id: "hive-ui",          title: "Beeline & Hue Interface", done: false },
        ]
      },
    ]
  },

  /* ── Apache Spark ─────────────────────────────────────────── */
  {
    id: "spark",
    title: "Apache Spark",
    category: "Spark",
    difficulty: DIFFICULTY.INTERMEDIATE,
    topics: 46,
    icon: "⚡",
    color: "from-orange-500 to-red-500",
    shadow: "rgba(249,115,22,0.35)",
    features: ["Code", "Diagrams", "Practice"],
    description: "Complete Apache Spark from RDDs to DataFrames, Spark SQL, Streaming, MLlib, Delta Lake, and performance tuning.",
    progress: 0,
    sections: [
      { id: "basics", label: "Basics", topics: [
          { id: "intro-big-data",     title: "Introduction to Big Data",      done: false },
          { id: "intro-spark",        title: "Introduction to Apache Spark",  done: false },
          { id: "spark-components",   title: "Spark Components",              done: false },
          { id: "spark-architecture", title: "Spark Architecture",            done: false },
          { id: "spark-setup",        title: "Spark Environment Setup",       done: false },
          { id: "spark-deployment",   title: "Spark Deployment Modes",        done: false },
          { id: "intro-rdd",          title: "Introduction to RDD",           done: false },
          { id: "rdd-operations",     title: "RDD Operations",                done: false },
          { id: "spark-persistence",  title: "Spark Persistence",             done: false },
        ]
      },
      { id: "core", label: "Core", topics: [
          { id: "dataframes",         title: "Spark DataFrames",              done: false },
          { id: "spark-sql",          title: "Spark SQL",                     done: false },
          { id: "df-transformations", title: "DataFrame Transformations",     done: false },
          { id: "df-actions",         title: "DataFrame Actions",             done: false },
          { id: "reading-writing",    title: "Reading & Writing Data",        done: false },
          { id: "spark-functions",    title: "Spark Functions",               done: false },
          { id: "spark-joins",        title: "Joins in Spark",                done: false },
          { id: "aggregations",       title: "Aggregations",                  done: false },
          { id: "window-functions",   title: "Window Functions",              done: false },
          { id: "optimization-basics",title: "Spark Optimization Basics",     done: false },
          { id: "shared-variables",   title: "Shared Variables",              done: false },
        ]
      },
      { id: "advanced", label: "Advanced", topics: [
          { id: "spark-internals",          title: "Spark Internals",               done: false },
          { id: "advanced-spark-sql",       title: "Advanced Spark SQL",            done: false },
          { id: "performance-optimization", title: "Performance Optimization",      done: false },
          { id: "spark-streaming",          title: "Spark Streaming",               done: false },
          { id: "structured-streaming-adv", title: "Structured Streaming Advanced", done: false },
          { id: "spark-kafka",              title: "Spark with Kafka",              done: false },
          { id: "spark-hive",               title: "Spark with Hive",               done: false },
          { id: "spark-hadoop",             title: "Spark with Hadoop",             done: false },
          { id: "mllib",                    title: "Machine Learning with MLlib",   done: false },
          { id: "graph-processing",         title: "Graph Processing with GraphX",  done: false },
          { id: "spark-cloud",              title: "Spark on Cloud",                done: false },
          { id: "spark-kubernetes",         title: "Spark on Kubernetes",           done: false },
          { id: "delta-lake",               title: "Delta Lake",                    done: false },
          { id: "spark-security",           title: "Security",                      done: false },
          { id: "monitoring-debugging",     title: "Monitoring & Debugging",        done: false },
        ]
      },
      { id: "pyspark", label: "PySpark", topics: [
          { id: "pyspark-intro",        title: "Introduction to PySpark",       done: false },
          { id: "pyspark-rdds",         title: "PySpark RDDs",                  done: false },
          { id: "pyspark-dataframes",   title: "PySpark DataFrames",            done: false },
          { id: "pyspark-advanced",     title: "PySpark Advanced",              done: false },
        ]
      },
      { id: "projects", label: "Projects", topics: [
          { id: "beginner-projects",    title: "Beginner Projects",             done: false },
          { id: "intermediate-projects",title: "Intermediate Projects",         done: false },
          { id: "advanced-projects",    title: "Advanced Projects",             done: false },
          { id: "capstone-project",     title: "Capstone — Data Lakehouse",     done: false },
        ]
      },
      { id: "interview-prep", label: "Interview Prep", topics: [
          { id: "interview-beginner",     title: "Beginner Interview Topics",   done: false },
          { id: "interview-intermediate", title: "Intermediate Interview Topics",done: false },
          { id: "interview-advanced",     title: "Advanced Interview Topics",   done: false },
        ]
      },
    ]
  },
];

/* ── JVM Topic (Full Detail) ─────────────────────────────── */
export const JVM_TOPIC = {
  id: "jvm",
  title: "JVM Architecture",
  courseId: "java-basic",
  section: "core",
  prev: "setup",
  next: "oop",

  introduction: `
The Java Virtual Machine (JVM) is the engine that runs your Java programs.
Think of it like a universal translator: you write Java code once, and the JVM
makes it run on any computer — Windows, Mac, or Linux — without changes.

This "Write Once, Run Anywhere" promise is what made Java one of the world's
most popular languages, powering everything from Android apps to banking systems
to Netflix's backend.
  `.trim(),

  realWorldAnalogy: {
    title: "Real-World Analogy: The Universal Movie Projector",
    body: `
Imagine a DVD containing a movie. The DVD itself doesn't know whether it will
be played on a Sony, Samsung, or LG player. The player (JVM) handles all
hardware differences and plays the movie (bytecode) correctly.

Your Java source code → DVD (bytecode .class file)
JVM                   → The universal DVD player
Different OS/Hardware → Sony vs Samsung vs LG player

The DVD works on any player because they all follow the same standard —
just like .class files run on any JVM.
    `.trim()
  },

  conceptSteps: [
    {
      step: 1,
      title: "Compilation",
      explanation: "Java source code (.java) is compiled by javac into platform-neutral bytecode (.class files).",
      code: `// HelloWorld.java — source code
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}

// Compile: javac HelloWorld.java → HelloWorld.class
// Run:     java HelloWorld`
    },
    {
      step: 2,
      title: "Class Loader Subsystem",
      explanation: `When you run 'java HelloWorld', the JVM's Class Loader kicks in.
It finds, loads, links, and initializes your .class file in three phases:
  1. Loading  — reads bytecode from disk into memory
  2. Linking  — verifies bytecode, prepares memory, resolves references
  3. Initialization — runs static blocks and initializes static variables`,
      code: `// Class loading happens automatically, but you can trigger it manually:
Class<?> clazz = Class.forName("com.example.MyClass");  // dynamic loading

// Three built-in class loaders:
// 1. Bootstrap ClassLoader  → loads java.lang.*, java.util.* (JDK classes)
// 2. Extension ClassLoader  → loads javax.*, security extensions
// 3. Application ClassLoader→ loads YOUR application classes from classpath`
    },
    {
      step: 3,
      title: "Runtime Data Areas (Memory)",
      explanation: `The JVM divides memory into regions, each with a specific purpose:`,
      code: `/*  JVM Memory Layout
    ┌─────────────────────────────────────────────────────┐
    │  METHOD AREA (Metaspace in Java 8+)                  │
    │  • Class metadata, static variables, constants       │
    │  • Shared across all threads                         │
    ├─────────────────────────────────────────────────────┤
    │  HEAP                                                │
    │  • All objects live here  (new MyObject())           │
    │  • Garbage Collector manages this area               │
    │  ┌──────────────┐  ┌──────────────────────────────┐ │
    │  │ Young Gen    │  │ Old Gen (Tenured)             │ │
    │  │ Eden | S0|S1 │  │ Long-lived objects            │ │
    │  └──────────────┘  └──────────────────────────────┘ │
    ├─────────────────────────────────────────────────────┤
    │  STACK  (per thread)                                 │
    │  • Local variables, method calls (stack frames)      │
    │  • Automatically cleaned when method returns         │
    ├─────────────────────────────────────────────────────┤
    │  PC REGISTER  (per thread)                           │
    │  • Points to the current instruction being executed  │
    ├─────────────────────────────────────────────────────┤
    │  NATIVE METHOD STACK                                  │
    │  • Used for native (C/C++) method calls               │
    └─────────────────────────────────────────────────────┘
*/

public class MemoryDemo {
    static int staticVar = 100;   // METHOD AREA

    public static void main(String[] args) {
        int localVar = 10;         // STACK (main thread)
        String name = "Java";      // HEAP (String object) + STACK (reference)

        Person p = new Person();   // HEAP
    }   // localVar, name reference cleaned from STACK
}       // p cleaned when GC runs`
    },
    {
      step: 4,
      title: "Execution Engine",
      explanation: `The Execution Engine actually runs the bytecode. It has two components:
  1. Interpreter — converts bytecode to machine code line by line (slower but starts fast)
  2. JIT Compiler — identifies 'hot' code paths and compiles them to native code (very fast)`,
      code: `// The JIT detects frequently-called (hot) code and compiles it natively.
// Example: a loop run 10,000+ times gets JIT-compiled:

for (int i = 0; i < 1_000_000; i++) {
    calculate(i);  // After ~10k calls, JIT compiles calculate() to native code
                   // Subsequent calls run at near-native speed!
}

// You can see JIT decisions with JVM flags:
// java -XX:+PrintCompilation MyApp
// java -Xint MyApp   (disable JIT, use only interpreter)`
    },
    {
      step: 5,
      title: "Garbage Collection",
      explanation: `The GC automatically frees memory occupied by objects no longer reachable.
This eliminates manual memory management (like in C/C++) and prevents memory leaks.`,
      code: `// Objects become eligible for GC when no references point to them

public class GCDemo {
    public static void main(String[] args) {
        Person alice = new Person("Alice");  // object created on heap
        Person bob   = new Person("Bob");

        alice = bob;  // alice reference now points to bob's object
                      // original "Alice" object is unreachable → GC eligible

        alice = null; // bob's object now unreachable → GC eligible

        // GC runs automatically — you can suggest it (not guaranteed):
        System.gc();
    }
}

// GC Algorithms available:
// Serial GC      → single-threaded, small apps
// Parallel GC    → multi-threaded throughput
// G1 GC (default)→ balanced, predictable pause times
// ZGC / Shenandoah → ultra-low latency (< 1ms pauses)`
    }
  ],

  diagramPrompt: `Create a detailed 3D architectural diagram of the Java Virtual Machine (JVM) with:

COMPONENTS:
1. Class Loader Subsystem (top layer, blue glowing box):
   - Bootstrap, Extension, Application loaders shown as nested boxes
   - Arrows showing: .java → javac → .class → ClassLoader flow

2. Runtime Data Areas (central section, divided into colored zones):
   - Heap (large, green): Young Gen (Eden + Survivor), Old Gen
   - Method Area/Metaspace (purple)
   - Per-Thread Stack (multiple thin orange stacks side by side)
   - PC Registers (small cyan strips)
   - Native Method Stack (gray)

3. Execution Engine (bottom layer, red/warm):
   - Interpreter (left side)
   - JIT Compiler (right side, with fire/speed effect)
   - Garbage Collector (circular arrows effect)

4. Native Interface (bottom strip, dark):
   - JNI labels
   - Connection arrows to OS

STYLE:
- Dark background (#0a0a0f)
- Neon glowing borders per component
- Floating 3D boxes with glass-morphism effect
- Animated data flow arrows (particles traveling along paths)
- Labels in white, component colors: blue, green, purple, orange, cyan
- Camera: 45-degree isometric view, slight perspective`,

  practiceQuestions: [
    {
      type: "mcq",
      id: "jvm-q1",
      question: "Which JVM component is responsible for converting bytecode to machine-specific native code at runtime?",
      options: [
        "Class Loader",
        "JIT Compiler",
        "Garbage Collector",
        "PC Register"
      ],
      answer: 1,
      explanation: "The JIT (Just-In-Time) Compiler detects frequently executed bytecode ('hot spots') and compiles them into native machine code for near-native performance."
    },
    {
      type: "mcq",
      id: "jvm-q2",
      question: "Where are local variables stored in the JVM memory model?",
      options: [
        "Heap",
        "Method Area",
        "Stack",
        "PC Register"
      ],
      answer: 2,
      explanation: "Each method invocation creates a Stack Frame on the thread's Stack. Local variables live in these frames and are automatically cleaned up when the method returns."
    },
    {
      type: "mcq",
      id: "jvm-q3",
      question: "What happens to an object when no references point to it?",
      options: [
        "It is immediately deleted",
        "It throws a NullPointerException",
        "It becomes eligible for Garbage Collection",
        "It moves to the Method Area"
      ],
      answer: 2,
      explanation: "Objects with no reachable references are 'unreachable' and become eligible for Garbage Collection. The GC reclaims this memory at an appropriate time."
    },
    {
      type: "coding",
      id: "jvm-q4",
      question: "Write a Java program that demonstrates object eligibility for garbage collection. Create two Person objects, reassign references, and add a comment explaining when each object becomes GC-eligible.",
      starterCode: `public class GCPractice {
    static class Person {
        String name;
        Person(String name) { this.name = name; }
    }

    public static void main(String[] args) {
        // Create two Person objects
        // TODO: Reassign references
        // TODO: Add comments about GC eligibility
    }
}`,
      sampleSolution: `public class GCPractice {
    static class Person {
        String name;
        Person(String name) { this.name = name; }
    }

    public static void main(String[] args) {
        Person p1 = new Person("Alice");  // Object A created
        Person p2 = new Person("Bob");    // Object B created

        p1 = p2;  // p1 now points to Object B
                  // Object A has NO references → GC ELIGIBLE

        p2 = null;  // p2 is null, but p1 still points to Object B
                    // Object B still has p1 reference → NOT eligible yet

        p1 = null;  // p1 is null now too
                    // Object B has NO references → GC ELIGIBLE

        System.out.println("Both objects are now GC-eligible");
    }
}`
    }
  ],

  keyTakeaways: [
    "JVM makes Java platform-independent by running bytecode (.class files) on any OS",
    "Class Loader loads, links, and initializes classes at runtime",
    "Memory is divided into Heap (objects), Stack (frames), Method Area (metadata)",
    "JIT Compiler converts hot bytecode to native code for maximum performance",
    "Garbage Collector automatically manages heap memory — no manual free()"
  ],

  visualNotes: {
    headline: "What is JVM?",
    tagline: "Java Virtual Machine — Write Once, Run Anywhere",
    sections: [
      {
        type: "equation",
        icon: "📌",
        color: "yellow",
        title: "DEFINITION",
        equation: "JVM  =  Development + Operations",
        parts: [
          { term: "Class Loader",      meaning: "Loads .class bytecode files into JVM memory" },
          { term: "Memory Areas",      meaning: "Heap, Stack, Method Area, PC Register" },
          { term: "Execution Engine",  meaning: "Interpreter + JIT Compiler runs bytecode" },
          { term: "Garbage Collector", meaning: "Automatically frees unused objects from Heap" },
        ],
      },
      {
        type: "definition",
        icon: "💬",
        color: "blue",
        title: "SIMPLE EXPLANATION",
        body: "JVM is a virtual engine that runs Java programs. It converts Java bytecode into machine-specific instructions at runtime — so your code works on any computer without changes.",
        formula: "Java Code → javac → Bytecode (.class) → JVM → Output",
        highlight: "This is Java's famous 'Write Once, Run Anywhere' promise.",
      },
      {
        type: "comparison",
        icon: "🔄",
        color: "cyan",
        title: "BEFORE JVM vs WITH JVM",
        before: {
          label: "Without JVM (Old Way)",
          points: [
            "Write separate code for each OS",
            "Recompile for every machine type",
            "No portability — tight coupling to hardware",
          ],
        },
        after: {
          label: "With JVM (Better Way)",
          points: [
            "Write once, run on any OS ✓",
            "One .class file works everywhere ✓",
            "JVM handles all platform differences ✓",
          ],
        },
      },
      {
        type: "goals",
        icon: "🎯",
        color: "green",
        title: "KEY GOALS OF JVM",
        points: [
          "Platform independence — same bytecode runs on Windows, Mac, Linux",
          "Automatic memory management via Garbage Collector",
          "Security sandbox — bytecode verified before execution",
          "JIT compilation — hot code paths compiled to native for speed",
          "Exception handling and thread management built-in",
        ],
      },
      {
        type: "components",
        icon: "🧱",
        color: "orange",
        title: "JVM = CLASS LOADER + MEMORY + EXECUTION",
        items: [
          { icon: "📦", name: "Class Loader",      desc: "Loads and links .class bytecode files at runtime" },
          { icon: "🧠", name: "Heap",              desc: "Where all objects live — managed by the GC" },
          { icon: "📋", name: "Stack",             desc: "Per-thread frames for local vars and method calls" },
          { icon: "⚡", name: "Execution Engine",  desc: "Interpreter + JIT Compiler — executes bytecode fast" },
        ],
      },
      {
        type: "flow",
        icon: "➡️",
        color: "purple",
        title: "HOW IT WORKS (FLOW DIAGRAM)",
        steps: [
          { label: "Java Code",  icon: "👨‍💻", desc: "HelloWorld.java" },
          { label: "Compiler",   icon: "⚙️",  desc: "javac command"   },
          { label: "Bytecode",   icon: "📄",  desc: ".class file"     },
          { label: "JVM",        icon: "🖥️",  desc: "java command"    },
          { label: "Output",     icon: "✅",  desc: "Result shown"    },
        ],
      },
      {
        type: "realworld",
        icon: "🌍",
        color: "pink",
        title: "REAL-WORLD EXAMPLE",
        example: "Android Apps / Netflix Backend",
        points: [
          "Android phones run Java apps via ART (Android Runtime — a JVM variant)",
          "Netflix uses Java on JVM for its high-scale microservices backend",
          "The same .jar file deploys on Windows, Mac, and Linux servers unchanged",
          "Banks run their core systems on Java/JVM for reliability and platform freedom",
        ],
        tagline: "This is possible because of JVM 🚀",
      },
      {
        type: "tips",
        icon: "💡",
        color: "indigo",
        title: "QUICK TIPS & MNEMONICS",
        tips: [
          { icon: "🧠", label: "Memory trick",  text: "JVM = 'Just Very Magical' — it magically runs the same code everywhere!" },
          { icon: "📌", label: "Remember",      text: "javac compiles → java runs. Two separate steps." },
          { icon: "⚡", label: "JIT vs Interpreter", text: "Interpreter is like reading a book word-by-word. JIT memorises frequently-read pages for speed." },
          { icon: "🗑️", label: "Garbage Collector", text: "You don't call free() in Java. GC automatically cleans up objects with no references." },
        ],
      },
    ],
  },
};
