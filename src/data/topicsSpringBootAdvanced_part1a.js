// topicsSpringBootAdvanced_part1a.js — Spring Boot Advanced: Sections 1–2
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// SECTION 1 — Microservices Architecture
// ─────────────────────────────────────────────

// 1. Introduction to Microservices
const TOPIC_MICROSERVICES_INTRO = {
  id: "microservices-intro",
  title: "Introduction to Microservices",
  courseId: "spring-boot-advanced",
  section: "sba-microservices",
  prev: null,
  next: "monolithic-vs-ms",

  introduction:
    "Microservices architecture is a software design approach in which a large application is decomposed into a collection of small, independently deployable services, each responsible for a specific business capability. " +
    "Each microservice runs in its own process, communicates over lightweight protocols (typically HTTP/REST or messaging queues), and can be developed, deployed, and scaled independently of the others. " +
    "This architectural style emerged as a response to the growing complexity of monolithic applications that became difficult to scale, maintain, and evolve over time. " +
    "In the Spring Boot ecosystem, microservices are first-class citizens: a single @SpringBootApplication annotation bootstraps a fully self-contained service with an embedded web server, making each service trivially deployable as a Docker container or a cloud function. " +
    "Spring Cloud, built on top of Spring Boot, provides the tooling needed for service discovery, distributed configuration, resilience, and API routing that are essential in any production microservices deployment. " +
    "Understanding microservices is a prerequisite for building scalable, resilient enterprise systems on the JVM.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Restaurant vs. a Food Court",
    body:
      "A monolithic application is like a traditional restaurant: one kitchen handles every dish, one team manages everything, and if the kitchen catches fire the entire restaurant shuts down.\n\n" +
      "Microservices are like a food court: each stall (service) specialises in one cuisine, has its own staff, its own equipment, and its own opening hours. If the pizza stall closes early, you can still get sushi. Each stall can expand its seating (scale) independently based on demand.\n\n" +
      "The food-court management system (API gateway) directs hungry customers to the right stall, handles payment uniformly, and enforces security — all without any single stall needing to know how the others work."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Anatomy of a Spring Boot Microservice",
      explanation:
        "Each microservice is a standalone Spring Boot application with its own main class, its own application.properties, and a focused set of REST endpoints that expose a single business domain. " +
        "The service owns its own database schema and exposes a clean API contract to the rest of the system.",
      code: `// OrderService — a dedicated microservice for order management
package com.example.orderservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication   // auto-configures embedded Tomcat, JPA, Jackson, etc.
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}

// src/main/resources/application.properties
// spring.application.name=order-service
// server.port=8081
// spring.datasource.url=jdbc:postgresql://localhost:5432/orders_db

// Domain-focused REST controller
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrder(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody @Valid CreateOrderRequest req) {
        Order saved = orderService.create(req);
        URI location = URI.create("/api/orders/" + saved.getId());
        return ResponseEntity.created(location).body(saved);
    }
}`
    },
    {
      step: 2,
      title: "Defining Clear Service Boundaries",
      explanation:
        "A microservice should follow the Single Responsibility Principle at the service level: own one business domain and one database. " +
        "Avoid the 'distributed monolith' anti-pattern where services share databases or call each other synchronously for every operation.",
      code: `// Separate microservices — each with its own Spring Boot app and schema
//
//  ┌──────────────────┐   REST    ┌──────────────────┐
//  │  UserService     │ ────────▶ │  OrderService    │
//  │  port: 8080      │           │  port: 8081      │
//  │  DB: users_db    │           │  DB: orders_db   │
//  └──────────────────┘           └──────────────────┘
//           │                              │
//           │           REST               ▼
//           └──────────────────▶  ┌──────────────────┐
//                                 │  InventoryService│
//                                 │  port: 8082      │
//                                 │  DB: inventory_db│
//                                 └──────────────────┘

// UserService — only knows about users
@SpringBootApplication
public class UserServiceApplication { ... }

// OrderService — only knows about orders; calls UserService for user data
@SpringBootApplication
public class OrderServiceApplication { ... }

// InventoryService — only knows about stock; called by OrderService
@SpringBootApplication
public class InventoryServiceApplication { ... }`
    },
    {
      step: 3,
      title: "Packaging as Executable JARs",
      explanation:
        "Spring Boot's Maven/Gradle plugin packages each microservice as a fat JAR containing all dependencies and an embedded Tomcat. " +
        "This self-contained artifact is the unit of deployment — it can run directly on a VM or inside a Docker container with a single command.",
      code: `<!-- pom.xml for order-service -->
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.0</version>
</parent>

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
        <groupId>org.springframework.cloud</groupId>
        <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
    </dependency>
</dependencies>

<!-- Build: mvn clean package → target/order-service-1.0.jar -->
<!-- Run:   java -jar target/order-service-1.0.jar            -->

# Dockerfile
FROM eclipse-temurin:21-jre
COPY target/order-service-1.0.jar app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]`
    }
  ],

  keyTakeaways: [
    "Microservices decompose a large application into small, focused services each owning a single business domain.",
    "Each Spring Boot microservice is a standalone @SpringBootApplication that starts an embedded server and manages its own database.",
    "Services communicate via REST/HTTP or asynchronous messaging — never by sharing a database.",
    "The fat JAR produced by the Spring Boot Maven plugin is the self-contained unit of deployment.",
    "Spring Cloud adds the cross-cutting concerns (discovery, config, routing, resilience) that microservices need in production.",
    "Avoiding the distributed-monolith anti-pattern requires strict service boundary enforcement from day one."
  ],

  practiceQuestions: [
    mcq(
      "ms-intro-mcq1",
      "Which statement best describes the microservices architectural style?",
      [
        "A single deployable unit that contains all application functionality for simplicity",
        "A collection of small, independently deployable services each responsible for a single business capability",
        "A multi-tier architecture where presentation, business logic, and data are separated into layers",
        "A serverless computing model where functions are deployed individually without a runtime"
      ],
      1,
      "Microservices architecture decomposes an application into small, independently deployable services each owning a focused business capability and communicating over lightweight protocols."
    ),
    coding(
      "ms-intro-coding1",
      "Create a minimal Spring Boot microservice for a Product domain. Write the main application class and a REST controller that returns a list of product names for GET /api/products.",
      `package com.example.productservice;

// TODO: Add the correct annotation to bootstrap this as a Spring Boot microservice
public class ProductServiceApplication {
    public static void main(String[] args) {
        // TODO: Launch the Spring Boot application
    }
}

// TODO: Create a @RestController mapped to /api/products
// GET /api/products should return a List<String> of product names`,
      `package com.example.productservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@SpringBootApplication
public class ProductServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ProductServiceApplication.class, args);
    }
}

@RestController
@RequestMapping("/api/products")
class ProductController {
    @GetMapping
    public List<String> getProducts() {
        return List.of("Laptop", "Keyboard", "Monitor");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Monolithic vs Microservices
// ─────────────────────────────────────────────
const TOPIC_MONOLITHIC_VS_MS = {
  id: "monolithic-vs-ms",
  title: "Monolithic vs Microservices",
  courseId: "spring-boot-advanced",
  section: "sba-microservices",
  prev: "microservices-intro",
  next: "service-communication",

  introduction:
    "Understanding the trade-offs between monolithic and microservices architectures is essential before adopting either approach. " +
    "A monolithic application packages all its functionality — presentation, business logic, and data access — into a single deployable unit. " +
    "This model is simple to develop and debug in the early stages of a project, but can become a liability as the codebase grows: a single change anywhere requires redeploying the entire application, scaling one bottleneck means scaling everything, and a bug in one module can crash the whole system. " +
    "Microservices trade away that simplicity in exchange for independent deployability, technology diversity, and granular scalability. " +
    "Each service can be updated, restarted, or scaled without touching the others. " +
    "However, this comes at the cost of distributed systems complexity: network latency, partial failure handling, eventual consistency, and the operational overhead of running many services. " +
    "Spring Boot makes the microservices path practical by reducing the per-service setup cost to near zero, while Spring Cloud supplies the infrastructure glue.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Swiss Army Knife vs. a Toolbox",
    body:
      "A monolith is like a Swiss Army knife: everything is in one tool, convenient to carry, simple to use for everyday tasks. But if the scissors break, the whole knife goes to the repair shop — and you cannot swap only the scissors for titanium ones.\n\n" +
      "Microservices are like a professional toolbox: each tool (service) is independent, can be replaced or upgraded on its own, and you can carry just the tools you need for a given job. You can hand the hammer to one person and the drill to another, working in parallel.\n\n" +
      "The downside of the toolbox is that you need a bag (orchestration platform) to carry everything, and coordination between tools takes extra planning."
  },

  conceptSteps: [
    {
      step: 1,
      title: "A Classic Spring Boot Monolith",
      explanation:
        "A monolithic Spring Boot application has all domains — users, orders, inventory — in a single project with one main class, one application.properties, and one shared database. " +
        "This is perfectly valid for small teams and simple domains.",
      code: `// Monolith: single Spring Boot application, all domains co-located
package com.example.monolith;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class EcommerceApplication {          // ONE deployable JAR
    public static void main(String[] args) {
        SpringApplication.run(EcommerceApplication.class, args);
    }
}

// All controllers in the same JAR
@RestController @RequestMapping("/users")
class UserController { /* user logic */ }

@RestController @RequestMapping("/orders")
class OrderController { /* order logic, can directly @Autowire UserService */ }

@RestController @RequestMapping("/inventory")
class InventoryController { /* inventory logic */ }

// application.properties — one database for everything
// spring.datasource.url=jdbc:postgresql://localhost:5432/ecommerce_db
// server.port=8080`
    },
    {
      step: 2,
      title: "The Same System as Microservices",
      explanation:
        "In the microservices version the same three domains become three separate Spring Boot applications, each with its own codebase, database, and deployment pipeline. " +
        "They communicate over the network instead of direct method calls.",
      code: `// Three separate Spring Boot projects:

// --- project: user-service (port 8080) ---
@SpringBootApplication
public class UserServiceApplication { ... }

@RestController @RequestMapping("/api/users")
class UserController {
    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) { ... }
}
// spring.datasource.url=jdbc:postgresql://users-db:5432/users

// --- project: order-service (port 8081) ---
@SpringBootApplication
public class OrderServiceApplication { ... }

@RestController @RequestMapping("/api/orders")
class OrderController {
    @Autowired RestTemplate restTemplate;   // HTTP call to user-service

    @PostMapping
    public Order createOrder(@RequestBody OrderRequest req) {
        // calls user-service over HTTP — no shared classes
        User user = restTemplate.getForObject(
            "http://user-service/api/users/" + req.getUserId(), User.class);
        ...
    }
}
// spring.datasource.url=jdbc:postgresql://orders-db:5432/orders

// --- project: inventory-service (port 8082) ---
@SpringBootApplication
public class InventoryServiceApplication { ... }
// spring.datasource.url=jdbc:postgresql://inventory-db:5432/inventory`
    },
    {
      step: 3,
      title: "Comparing Key Dimensions",
      explanation:
        "The right architecture depends on team size, deployment frequency, scaling requirements, and operational maturity. " +
        "Use a monolith to start fast; migrate to microservices as specific pain points emerge.",
      code: `/*
 * COMPARISON: Monolith vs Microservices
 * ─────────────────────────────────────────────────────────────────────────
 * Dimension             │ Monolith              │ Microservices
 * ─────────────────────────────────────────────────────────────────────────
 * Deployment unit       │ One fat JAR           │ N independent JARs/images
 * Database              │ Shared schema         │ One schema per service
 * Scaling               │ Scale whole app       │ Scale individual service
 * Technology stack      │ Uniform               │ Polyglot possible
 * Development speed     │ Fast early on         │ Faster at scale (parallel)
 * Testing               │ Simple integration    │ Complex contract testing
 * Failure isolation     │ One crash kills all   │ Failures contained
 * Operational overhead  │ Low                   │ High (K8s, tracing, etc.)
 * Recommended for       │ < 5 devs, MVP, startup│ 5+ teams, high scale
 * ─────────────────────────────────────────────────────────────────────────
 *
 * Spring Boot supports BOTH:
 * - Monolith: standard @SpringBootApplication, all modules in one project
 * - Microservices: one @SpringBootApplication per service + Spring Cloud
 */`
    }
  ],

  keyTakeaways: [
    "Monoliths deploy as a single unit: simple to build initially but hard to scale and evolve as complexity grows.",
    "Microservices trade simplicity for independent deployability, granular scalability, and fault isolation.",
    "Each microservice owns its own database — shared databases introduce tight coupling and defeat the purpose.",
    "The distributed nature of microservices introduces network latency, partial failures, and eventual consistency challenges.",
    "Start with a monolith and extract microservices when specific scaling or team-autonomy pain points justify the operational cost.",
    "Spring Boot's tiny startup footprint and embedded server make each microservice cheap to create and deploy."
  ],

  practiceQuestions: [
    mcq(
      "mono-vs-ms-mcq1",
      "Which of the following is an advantage of microservices over a monolithic architecture?",
      [
        "Lower operational overhead due to fewer running processes",
        "Simpler debugging because all code runs in one JVM process",
        "Independent scaling of individual services based on their specific load",
        "Avoidance of network latency since services share the same memory"
      ],
      2,
      "Independent scaling is a key advantage of microservices: you can scale only the high-load service (e.g., order-service) without scaling the entire application. The other options describe monolith advantages, not microservices advantages."
    ),
    coding(
      "mono-vs-ms-coding1",
      "Refactor a monolithic OrderController so it calls a separate UserService over HTTP. The order creation endpoint should fetch the user from http://user-service/api/users/{userId} using RestTemplate before saving the order.",
      `package com.example.orderservice;

import org.springframework.web.bind.annotation.*;

// Monolithic version — UserService is injected directly
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private UserService userService;   // direct dependency — monolith only

    @PostMapping
    public Order createOrder(@RequestBody OrderRequest req) {
        User user = userService.findById(req.getUserId()); // direct call
        // TODO: Refactor to use RestTemplate to call user-service over HTTP
        return new Order(user, req.getItems());
    }
}`,
      `package com.example.orderservice;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private RestTemplate restTemplate;  // HTTP client — microservices style

    @PostMapping
    public Order createOrder(@RequestBody OrderRequest req) {
        // HTTP call to user-service — no shared code, only the contract matters
        User user = restTemplate.getForObject(
            "http://user-service/api/users/" + req.getUserId(),
            User.class
        );
        return new Order(user, req.getItems());
    }
}

// Configuration class to register RestTemplate as a Spring bean
@org.springframework.context.annotation.Configuration
class AppConfig {
    @org.springframework.context.annotation.Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. Service Communication
// ─────────────────────────────────────────────
const TOPIC_SERVICE_COMM = {
  id: "service-communication",
  title: "Service Communication",
  courseId: "spring-boot-advanced",
  section: "sba-microservices",
  prev: "monolithic-vs-ms",
  next: "api-gateway",

  introduction:
    "In a microservices architecture, services must communicate with one another to fulfill business requests that span multiple domains. " +
    "There are two primary communication styles: synchronous, where the caller waits for a response, and asynchronous, where the caller sends a message and continues without waiting. " +
    "For synchronous HTTP communication Spring Boot provides two main options: RestTemplate (the classic, blocking HTTP client included since Spring 3) and WebClient (the reactive, non-blocking client introduced in Spring 5 as part of Spring WebFlux). " +
    "RestTemplate is simple to use and sufficient for most traditional applications, but it blocks a thread for the duration of each HTTP call, which can become a bottleneck under high concurrency. " +
    "WebClient uses a reactive, event-loop model and can handle thousands of concurrent requests with a small, fixed thread pool. " +
    "Spring Cloud OpenFeign offers a third option: a declarative HTTP client that turns a Java interface into a fully configured HTTP client, eliminating boilerplate entirely. " +
    "Understanding when to use each client is fundamental to building efficient, resilient inter-service communication.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Phone Call vs. Email vs. Automated Form",
    body:
      "RestTemplate is like making a phone call: you dial, wait on the line until the other person answers and gives you an answer, then hang up. Simple and direct, but your hands are tied while you wait.\n\n" +
      "WebClient is like sending a text message with a callback: you fire the message and carry on with your day. When the reply arrives, your phone buzzes and you handle it — your time was never blocked.\n\n" +
      "Feign Client is like an automated form submission system: you define the form fields (method signature) and the system handles filling in the URL, serialising the body, and parsing the response without you writing a single line of HTTP plumbing."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Synchronous HTTP with RestTemplate",
      explanation:
        "RestTemplate is the traditional Spring HTTP client. It is synchronous and blocking — the calling thread waits until the remote service responds. " +
        "It is still widely used in non-reactive Spring Boot 2/3 applications.",
      code: `package com.example.orderservice;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.bind.annotation.*;

@Configuration
class RestConfig {
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private RestTemplate restTemplate;

    // GET call — returns a single object
    @GetMapping("/{id}/user")
    public User getOrderUser(@PathVariable Long id) {
        String url = "http://user-service/api/users/" + id;
        return restTemplate.getForObject(url, User.class);
    }

    // POST call — sends a body and gets a response
    @PostMapping("/{id}/notify")
    public NotificationResponse notifyUser(@PathVariable Long id,
                                            @RequestBody Notification n) {
        String url = "http://notification-service/api/notify";
        return restTemplate.postForObject(url, n, NotificationResponse.class);
    }

    // Full control with ResponseEntity
    @GetMapping("/{id}/inventory")
    public ResponseEntity<Stock> checkStock(@PathVariable Long id) {
        String url = "http://inventory-service/api/stock/" + id;
        return restTemplate.getForEntity(url, Stock.class);
    }
}`
    },
    {
      step: 2,
      title: "Non-Blocking HTTP with WebClient",
      explanation:
        "WebClient is the modern, reactive alternative to RestTemplate. It is non-blocking: the calling thread is never parked waiting for a response. " +
        "It integrates with Project Reactor (Mono/Flux) and is the recommended client for new Spring Boot 3 applications, even outside a fully reactive stack.",
      code: `package com.example.orderservice;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
import reactor.core.publisher.Flux;

@Configuration
class WebClientConfig {
    @Bean
    public WebClient.Builder webClientBuilder() {
        return WebClient.builder();
    }
}

@org.springframework.stereotype.Service
public class UserClientService {

    private final WebClient webClient;

    public UserClientService(WebClient.Builder builder) {
        this.webClient = builder
            .baseUrl("http://user-service")
            .build();
    }

    // Reactive: returns Mono (0 or 1 item)
    public Mono<User> getUserById(Long id) {
        return webClient.get()
            .uri("/api/users/{id}", id)
            .retrieve()
            .bodyToMono(User.class);
    }

    // Reactive: returns Flux (0 to N items)
    public Flux<User> getAllUsers() {
        return webClient.get()
            .uri("/api/users")
            .retrieve()
            .bodyToFlux(User.class);
    }

    // Block when you need a synchronous result in a non-reactive context
    public User getUserByIdSync(Long id) {
        return getUserById(id).block();   // avoid block() in reactive pipelines
    }
}`
    },
    {
      step: 3,
      title: "Choosing Between RestTemplate and WebClient",
      explanation:
        "RestTemplate is simpler and sufficient for low-to-medium concurrency applications. " +
        "WebClient scales better under high concurrency because it does not block threads. " +
        "For new projects, Spring recommends WebClient; RestTemplate was deprecated for new features in Spring 5.3.",
      code: `/*
 * DECISION GUIDE: RestTemplate vs WebClient
 * ─────────────────────────────────────────────────────────────────────
 * Criterion               │ RestTemplate        │ WebClient
 * ─────────────────────────────────────────────────────────────────────
 * Threading model         │ Blocking (1 thread  │ Non-blocking (event loop)
 *                         │  per request)       │
 * Concurrency             │ Limited by thread   │ Thousands with few threads
 *                         │  pool size          │
 * API style               │ Imperative          │ Reactive (Mono/Flux) or
 *                         │                     │  block() for sync use
 * Spring Boot version     │ 2.x and 3.x         │ 2.x and 3.x (recommended)
 * Stack requirement       │ None                │ spring-boot-starter-webflux
 * Ease of use             │ Simple              │ More fluent, slightly more
 *                         │                     │  complex for beginners
 * Deprecation             │ No new features     │ Actively developed
 *                         │  since Spring 5.3   │
 * Best for                │ Legacy apps, simple │ New apps, high concurrency,
 *                         │  scripts            │  streaming APIs
 * ─────────────────────────────────────────────────────────────────────
 *
 * Rule of thumb:
 *   - New project → WebClient
 *   - Existing RestTemplate code → no urgency to migrate, but prefer
 *     WebClient for new endpoints
 */`
    }
  ],

  keyTakeaways: [
    "RestTemplate is the classic blocking HTTP client: simple to use but allocates one thread per in-flight request.",
    "WebClient is the modern non-blocking client built on Project Reactor; it handles high concurrency with a small thread pool.",
    "Spring recommends WebClient for new development; RestTemplate is in maintenance mode since Spring 5.3.",
    "Use WebClient.block() sparingly to bridge reactive and imperative code — avoid it inside reactive pipelines.",
    "Feign (covered later) offers a declarative alternative that generates the HTTP client from an annotated interface.",
    "Both clients support customisation: timeouts, headers, error handling, interceptors, and load balancing."
  ],

  practiceQuestions: [
    mcq(
      "svc-comm-mcq1",
      "What is the primary advantage of WebClient over RestTemplate for inter-service communication?",
      [
        "WebClient uses less memory because it does not parse JSON responses",
        "WebClient is non-blocking and does not tie up a thread while waiting for a remote response",
        "WebClient automatically retries failed requests without any additional configuration",
        "WebClient is the only Spring HTTP client that supports HTTPS connections"
      ],
      1,
      "WebClient's key advantage is its non-blocking, reactive model. Instead of parking a thread for the duration of the HTTP call, WebClient registers a callback and frees the thread immediately, allowing the same thread pool to serve many more concurrent requests."
    ),
    coding(
      "svc-comm-coding1",
      "Implement a ProductClientService that uses WebClient to fetch a product by ID from http://product-service/api/products/{id}. Return Mono<Product>.",
      `package com.example.orderservice;

import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

public class ProductClientService {

    private final WebClient webClient;

    public ProductClientService(WebClient.Builder builder) {
        // TODO: Build a WebClient with base URL http://product-service
    }

    // TODO: Implement getProductById that performs GET /api/products/{id}
    // and returns Mono<Product>
    public Mono<Product> getProductById(Long id) {
        return null; // replace with real implementation
    }
}`,
      `package com.example.orderservice;

import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Service
public class ProductClientService {

    private final WebClient webClient;

    public ProductClientService(WebClient.Builder builder) {
        this.webClient = builder
            .baseUrl("http://product-service")
            .build();
    }

    public Mono<Product> getProductById(Long id) {
        return webClient.get()
            .uri("/api/products/{id}", id)
            .retrieve()
            .bodyToMono(Product.class);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. API Gateway
// ─────────────────────────────────────────────
const TOPIC_API_GATEWAY = {
  id: "api-gateway",
  title: "API Gateway",
  courseId: "spring-boot-advanced",
  section: "sba-microservices",
  prev: "service-communication",
  next: "service-discovery",

  introduction:
    "An API gateway is a single entry point that sits in front of all your microservices and handles cross-cutting concerns such as routing, authentication, rate limiting, SSL termination, request/response transformation, and logging. " +
    "Without a gateway, every client (web app, mobile app, third-party consumer) must know the host and port of each microservice, deal with CORS from multiple origins, and implement authentication separately for each service. " +
    "The gateway consolidates all of this into one surface, exposing a unified API to the outside world while the internal service topology remains free to change. " +
    "Spring Cloud Gateway is the modern, reactive API gateway built specifically for Spring Boot microservices. " +
    "It is built on Spring WebFlux and Project Reactor, making it fully non-blocking and capable of handling very high request throughput with minimal resources. " +
    "Routes are defined either programmatically via a RouteLocator bean or declaratively in application.yml, and can be combined with predicates (conditions on the request) and filters (transformations applied before or after routing).",

  realWorldAnalogy: {
    title: "Real-World Analogy: Airport Check-in Desk",
    body:
      "Imagine an international airport with dozens of airlines operating from different gates. Without a centralised check-in system, every passenger would need to know which gate to go to, show their passport at each gate, and negotiate different luggage rules per airline.\n\n" +
      "An API gateway is the airport's central check-in desk: passengers (clients) all arrive at one place, their identity is verified once (authentication), their ticket is inspected (routing rule matched), and they are directed to the correct gate (microservice). The passenger never needs to know the internal layout of the airport.\n\n" +
      "Security officers at the front door (rate limiting, firewall rules) ensure no single passenger monopolises the check-in queues."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Setting Up Spring Cloud Gateway",
      explanation:
        "Add the spring-cloud-starter-gateway dependency to a new Spring Boot project. The gateway itself is a Spring Boot application — it needs no special annotations beyond @SpringBootApplication.",
      code: `<!-- pom.xml for api-gateway service -->
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.0</version>
</parent>

<dependencies>
    <!-- Spring Cloud Gateway (reactive, non-blocking) -->
    <dependency>
        <groupId>org.springframework.cloud</groupId>
        <artifactId>spring-cloud-starter-gateway</artifactId>
    </dependency>
    <!-- Eureka client so the gateway can discover services by name -->
    <dependency>
        <groupId>org.springframework.cloud</groupId>
        <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
    </dependency>
</dependencies>

// src/main/java/com/example/gateway/GatewayApplication.java
package com.example.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication   // no extra annotation needed — gateway is auto-configured
public class GatewayApplication {
    public static void main(String[] args) {
        SpringApplication.run(GatewayApplication.class, args);
    }
}`
    },
    {
      step: 2,
      title: "Declarative Routes in application.yml",
      explanation:
        "The simplest way to configure routes is in application.yml. Each route specifies a unique id, a URI (destination service), one or more predicates (matching conditions), and optional filters.",
      code: `# src/main/resources/application.yml

spring:
  application:
    name: api-gateway
  cloud:
    gateway:
      routes:
        # Route to user-service: /api/users/** → http://user-service
        - id: user-service-route
          uri: lb://user-service           # lb:// = load-balanced via Eureka
          predicates:
            - Path=/api/users/**           # match any path starting with /api/users/
          filters:
            - StripPrefix=0                # keep path as-is
            - AddRequestHeader=X-Gateway-Source, api-gateway

        # Route to order-service: /api/orders/** → http://order-service
        - id: order-service-route
          uri: lb://order-service
          predicates:
            - Path=/api/orders/**
            - Method=GET,POST              # only allow GET and POST
          filters:
            - StripPrefix=0

        # Route to inventory-service with rewrite
        - id: inventory-service-route
          uri: lb://inventory-service
          predicates:
            - Path=/inventory/**
          filters:
            - RewritePath=/inventory/(?<segment>.*), /api/inventory/\${segment}

server:
  port: 8080   # gateway listens on 8080; all services on different ports internally

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/`
    },
    {
      step: 3,
      title: "Programmatic Routes with RouteLocator",
      explanation:
        "For more complex routing logic, define routes programmatically using a RouteLocator bean. " +
        "This gives you the full power of Java when constructing predicates and filters.",
      code: `package com.example.gateway;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {

    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        return builder.routes()
            // Route 1: forward /api/users/** to user-service
            .route("user-service-route", r -> r
                .path("/api/users/**")
                .filters(f -> f
                    .addRequestHeader("X-Gateway-Source", "api-gateway")
                    .addResponseHeader("X-Response-Time", "fast"))
                .uri("lb://user-service"))

            // Route 2: forward /api/orders/** to order-service
            .route("order-service-route", r -> r
                .path("/api/orders/**")
                .and()
                .method("GET", "POST")
                .filters(f -> f
                    .requestRateLimiter(c -> c
                        .setRateLimiter(redisRateLimiter())))
                .uri("lb://order-service"))

            // Route 3: rewrite path and forward to inventory-service
            .route("inventory-route", r -> r
                .path("/inventory/**")
                .filters(f -> f
                    .rewritePath("/inventory/(?<segment>.*)",
                                 "/api/inventory/\${segment}"))
                .uri("lb://inventory-service"))
            .build();
    }
}`
    }
  ],

  keyTakeaways: [
    "An API gateway is the single entry point for all client traffic, handling routing, authentication, rate limiting, and cross-cutting concerns.",
    "Spring Cloud Gateway is a reactive, non-blocking gateway built on WebFlux — it replaces the older Zuul gateway.",
    "Routes can be configured declaratively in application.yml or programmatically via a RouteLocator @Bean.",
    "Predicates match incoming requests (by path, method, header, query param) and filters transform them (add headers, rewrite paths, rate limit).",
    "Using lb:// URIs with Eureka enables load-balanced routing to registered service instances.",
    "The gateway insulates clients from internal service topology changes — clients never need updated service URLs."
  ],

  practiceQuestions: [
    mcq(
      "api-gw-mcq1",
      "Which Spring Cloud Gateway predicate would you use to match only requests with the path /api/products/**?",
      [
        "- Method=GET",
        "- Path=/api/products/**",
        "- Host=api.example.com",
        "- Header=Authorization, Bearer.*"
      ],
      1,
      "The Path predicate matches requests based on the URL path. The pattern /api/products/** matches any URL that starts with /api/products/. The other options match on HTTP method, Host header, or Authorization header respectively."
    ),
    coding(
      "api-gw-coding1",
      "Configure a Spring Cloud Gateway RouteLocator bean that routes GET /api/catalog/** to lb://catalog-service and adds a request header X-Source with value gateway.",
      `package com.example.gateway;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {

    @Bean
    public RouteLocator routes(RouteLocatorBuilder builder) {
        return builder.routes()
            // TODO: Add a route "catalog-route" that:
            //   1. Matches path /api/catalog/**
            //   2. Allows only GET requests
            //   3. Adds request header X-Source = "gateway"
            //   4. Routes to lb://catalog-service
            .build();
    }
}`,
      `package com.example.gateway;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {

    @Bean
    public RouteLocator routes(RouteLocatorBuilder builder) {
        return builder.routes()
            .route("catalog-route", r -> r
                .path("/api/catalog/**")
                .and()
                .method("GET")
                .filters(f -> f
                    .addRequestHeader("X-Source", "gateway"))
                .uri("lb://catalog-service"))
            .build();
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. Service Discovery
// ─────────────────────────────────────────────
const TOPIC_SERVICE_DISCOVERY = {
  id: "service-discovery",
  title: "Service Discovery",
  courseId: "spring-boot-advanced",
  section: "sba-microservices",
  prev: "api-gateway",
  next: "eureka-server",

  introduction:
    "In a microservices environment, services are ephemeral: they start, stop, scale up, and shift to different hosts and ports constantly — especially in containerised deployments on Kubernetes or Docker Swarm. " +
    "Hardcoding IP addresses and ports into configuration files is therefore impractical and fragile. " +
    "Service discovery solves this by maintaining a real-time registry of every running service instance. " +
    "When a service starts up, it registers itself with the discovery server, advertising its name, host, port, and health status. " +
    "When another service wants to call it, instead of looking up a hardcoded address it queries the registry: 'Give me an instance of order-service' — and the registry returns a live address. " +
    "This is called client-side discovery, and it is the model used by Netflix Eureka (the most popular Spring Cloud service registry). " +
    "An alternative is server-side discovery, where a load balancer (like an API gateway) queries the registry on behalf of the client. " +
    "Spring Cloud provides first-class support for Eureka, Consul, and Kubernetes-native discovery through the spring-cloud-starter-discovery-client abstraction.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Dynamic Phone Book",
    body:
      "In a static world, you memorise your friends' phone numbers (hardcoded IPs). When they change their number, you are stuck.\n\n" +
      "Service discovery is like a live phone book maintained by a receptionist (Eureka): every employee (microservice) registers their current extension when they arrive at work, and de-registers when they leave. " +
      "When you need to reach the 'accounts department' (order-service), you call the receptionist, who tells you the current extension — even if the accounts team has moved desks today.\n\n" +
      "If there are three people in the accounts department (three order-service instances), the receptionist can round-robin calls across all three — that is load balancing built on top of service discovery."
  },

  conceptSteps: [
    {
      step: 1,
      title: "How Service Discovery Works (Eureka Model)",
      explanation:
        "Eureka Server maintains a registry (map of service name → list of instances). " +
        "Each service instance sends a heartbeat every 30 seconds; instances that miss heartbeats are evicted. " +
        "Clients cache the registry locally, so discovery still works during brief Eureka server outages.",
      code: `/*
 * SERVICE DISCOVERY FLOW (Client-Side with Eureka)
 *
 *  1. Eureka Server starts (port 8761)
 *     └─ Maintains registry: { "order-service": ["10.0.0.2:8081"] }
 *
 *  2. order-service starts
 *     └─ Sends POST /eureka/apps/ORDER-SERVICE with its host:port
 *     └─ Sends heartbeat every 30s (GET /eureka/apps/ORDER-SERVICE)
 *
 *  3. api-gateway starts
 *     └─ Fetches full registry from Eureka
 *     └─ Caches registry locally (refreshes every 30s)
 *
 *  4. Incoming request: GET /api/orders/42
 *     api-gateway resolves lb://order-service
 *     └─ Looks up "order-service" in local cache → ["10.0.0.2:8081"]
 *     └─ Picks instance via round-robin load balancing
 *     └─ Forwards request to http://10.0.0.2:8081/api/orders/42
 *
 *  5. order-service shuts down
 *     └─ Sends DELETE /eureka/apps/ORDER-SERVICE/i-xxxxx
 *     └─ Registry updated → removed from lb://order-service pool
 */`
    },
    {
      step: 2,
      title: "Registering a Service with Eureka",
      explanation:
        "To register a Spring Boot microservice with Eureka, add the Eureka client dependency and configure the Eureka server URL in application.yml. " +
        "The @EnableDiscoveryClient annotation is optional in Spring Boot 3 — auto-configuration handles registration automatically.",
      code: `<!-- pom.xml: add Eureka client dependency -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
</dependency>

// Main class — @EnableDiscoveryClient is optional in Spring Boot 3
package com.example.orderservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient   // explicit registration (optional, auto-configured in SB 3)
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}

# application.yml
spring:
  application:
    name: order-service          # this is the name registered in Eureka

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
  instance:
    prefer-ip-address: true      # register with IP (useful in Docker)
    lease-renewal-interval-in-seconds: 30`
    },
    {
      step: 3,
      title: "Client-Side Load Balancing with @LoadBalanced",
      explanation:
        "Once a service is registered, other services can call it by name using lb:// URIs. " +
        "RestTemplate and WebClient become load-balanced by annotating their @Bean with @LoadBalanced — Spring Cloud Loadbalancer intercepts calls and resolves the logical name to a real instance.",
      code: `package com.example.apigateway;

import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class LoadBalancedClientConfig {

    // @LoadBalanced makes RestTemplate resolve lb://service-name via Eureka
    @Bean
    @LoadBalanced
    public RestTemplate loadBalancedRestTemplate() {
        return new RestTemplate();
    }

    // Same for WebClient
    @Bean
    @LoadBalanced
    public WebClient.Builder loadBalancedWebClientBuilder() {
        return WebClient.builder();
    }
}

// Usage: refer to service by registered Eureka name
@Service
public class OrderClient {
    @Autowired private RestTemplate restTemplate;

    public Order getOrder(Long id) {
        // "order-service" is resolved to a real host:port by Spring Cloud LoadBalancer
        return restTemplate.getForObject(
            "http://order-service/api/orders/" + id, Order.class);
    }
}`
    }
  ],

  keyTakeaways: [
    "Service discovery replaces hardcoded service addresses with a dynamic registry that services self-register into.",
    "Eureka is the most widely used Spring Cloud service registry; each instance registers on startup and heartbeats every 30 seconds.",
    "Clients cache the registry locally, providing resilience against brief Eureka server outages.",
    "Adding @EnableDiscoveryClient (or relying on auto-configuration in Spring Boot 3) plus Eureka's URL in application.yml is all that is needed to register.",
    "@LoadBalanced on a RestTemplate or WebClient bean enables logical service-name resolution and client-side load balancing.",
    "Spring Cloud abstracts the underlying registry — the same code works with Eureka, Consul, or Kubernetes native discovery."
  ],

  practiceQuestions: [
    mcq(
      "svc-disc-mcq1",
      "What does annotating a RestTemplate @Bean with @LoadBalanced enable?",
      [
        "The RestTemplate will retry failed requests automatically up to three times",
        "The RestTemplate resolves logical service names (e.g., http://order-service) to real host:port via the service registry",
        "The RestTemplate switches to a non-blocking I/O model similar to WebClient",
        "The RestTemplate compresses request and response bodies to reduce network traffic"
      ],
      1,
      "@LoadBalanced instructs Spring Cloud LoadBalancer to intercept outgoing RestTemplate calls. When the URL contains a logical service name (e.g., http://order-service), LoadBalancer queries the registry, picks a live instance, and substitutes the real host and port before the request is sent."
    ),
    coding(
      "svc-disc-coding1",
      "Configure a load-balanced WebClient.Builder bean and use it to build a InventoryClient that calls GET http://inventory-service/api/stock/{productId} returning Mono<Integer>.",
      `package com.example.orderservice;

import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

// TODO: Create a @Configuration class that declares a @LoadBalanced WebClient.Builder bean

// TODO: Create an InventoryClient @Service that:
//   1. Injects the load-balanced WebClient.Builder
//   2. Builds a WebClient with base URL http://inventory-service
//   3. Exposes getStock(Long productId) returning Mono<Integer>`,
      `package com.example.orderservice;

import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Configuration
class WebClientConfig {
    @Bean
    @LoadBalanced
    public WebClient.Builder loadBalancedWebClientBuilder() {
        return WebClient.builder();
    }
}

@Service
public class InventoryClient {

    private final WebClient webClient;

    public InventoryClient(@LoadBalanced WebClient.Builder builder) {
        this.webClient = builder
            .baseUrl("http://inventory-service")
            .build();
    }

    public Mono<Integer> getStock(Long productId) {
        return webClient.get()
            .uri("/api/stock/{productId}", productId)
            .retrieve()
            .bodyToMono(Integer.class);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 2 — Spring Cloud Essentials
// ─────────────────────────────────────────────

// 6. Eureka Server
const TOPIC_EUREKA_SERVER = {
  id: "eureka-server",
  title: "Eureka Server",
  courseId: "spring-boot-advanced",
  section: "sba-spring-cloud",
  prev: "service-discovery",
  next: "config-server",

  introduction:
    "Netflix Eureka is a REST-based service registry originally built by Netflix and open-sourced as part of the Netflix OSS stack. " +
    "Spring Cloud integrates Eureka seamlessly, providing a @EnableEurekaServer annotation that turns any Spring Boot application into a fully functional service registry in seconds. " +
    "The Eureka server maintains an in-memory registry of all registered service instances, their host addresses, ports, and health status. " +
    "Registered clients send a heartbeat every 30 seconds (by default) to renew their lease; if a client misses three consecutive heartbeats the server evicts it from the registry. " +
    "Eureka implements a self-preservation mode: when a large number of clients suddenly stop sending heartbeats (suggesting a network partition rather than actual failures), the server stops evicting instances to avoid removing healthy services. " +
    "For high availability, multiple Eureka server instances can be run and configured to peer-replicate their registries. " +
    "Although Consul and Kubernetes native discovery are increasingly popular alternatives, Eureka remains the most battle-tested Spring Cloud service registry for Java microservices.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Hotel Front Desk",
    body:
      "Eureka Server is the front desk of a large hotel. When a guest (microservice) checks in, they register their name and room number. The front desk updates its registry.\n\n" +
      "When another guest wants to leave a message for 'room service' (another microservice), they ask the front desk: 'Where is room service?' and the front desk looks up the current room number from the registry.\n\n" +
      "If a guest checks out without informing the front desk, their heartbeat (daily wake-up call) stops. After missing three calls, the front desk marks the room as vacant. Self-preservation mode kicks in during a fire drill — the front desk does not immediately mark everyone as checked out just because no one is answering their rooms."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Creating the Eureka Server",
      explanation:
        "A Eureka server is a standard Spring Boot application with the spring-cloud-starter-netflix-eureka-server dependency and @EnableEurekaServer on the main class. " +
        "The server should configure itself as a standalone (non-registering, non-fetching) instance.",
      code: `<!-- pom.xml for eureka-server project -->
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.0</version>
</parent>

<dependencies>
    <dependency>
        <groupId>org.springframework.cloud</groupId>
        <artifactId>spring-cloud-starter-netflix-eureka-server</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
</dependencies>

<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.springframework.cloud</groupId>
            <artifactId>spring-cloud-dependencies</artifactId>
            <version>2023.0.1</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>

// Main class
package com.example.eurekaserver;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

@SpringBootApplication
@EnableEurekaServer    // activates the Eureka registry endpoint
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}`
    },
    {
      step: 2,
      title: "Configuring the Eureka Server (application.yml)",
      explanation:
        "A standalone Eureka server should NOT register itself or fetch the registry from itself. " +
        "Set register-with-eureka and fetch-registry to false to prevent the server from treating itself as a client.",
      code: `# src/main/resources/application.yml (eureka-server)

server:
  port: 8761   # standard Eureka port — all clients default to this

spring:
  application:
    name: eureka-server

eureka:
  instance:
    hostname: localhost
  client:
    register-with-eureka: false   # server should not register itself
    fetch-registry: false         # server does not fetch from another server

  server:
    enable-self-preservation: false   # disable in dev/test (enable in production)
    eviction-interval-timer-in-ms: 5000  # check for expired leases every 5s

# Access the Eureka dashboard at: http://localhost:8761
# Registry REST API:            GET http://localhost:8761/eureka/apps`
    },
    {
      step: 3,
      title: "Registering a Client and Verifying",
      explanation:
        "Any Spring Boot service with the Eureka client dependency registers automatically on startup. " +
        "Use @EnableDiscoveryClient (optional in Spring Boot 3) and point the client at the server URL. " +
        "After startup, the service appears on the Eureka dashboard.",
      code: `<!-- Client service pom.xml — add Eureka client -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
</dependency>

// Client main class
package com.example.orderservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient   // optional in Spring Boot 3 — auto-configured
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}

# application.yml (order-service)
spring:
  application:
    name: order-service   # name shown in Eureka registry

server:
  port: 8081

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
  instance:
    prefer-ip-address: true
    lease-renewal-interval-in-seconds: 10   # faster renewal for dev
    lease-expiration-duration-in-seconds: 30

# Verification: visit http://localhost:8761
# → You should see ORDER-SERVICE listed under "Instances currently registered with Eureka"`
    }
  ],

  keyTakeaways: [
    "@EnableEurekaServer on a Spring Boot main class is all that is needed to create a Eureka registry server.",
    "Set register-with-eureka: false and fetch-registry: false on the server so it does not try to register with itself.",
    "The Eureka dashboard at http://localhost:8761 provides a real-time view of all registered instances.",
    "Client services register by adding the Eureka client dependency and providing the server URL in application.yml.",
    "Heartbeat interval (default 30s) and self-preservation mode are key production tuning parameters.",
    "For high availability, run two or more Eureka servers and configure them to peer-replicate by pointing at each other."
  ],

  practiceQuestions: [
    mcq(
      "eureka-mcq1",
      "What is the purpose of setting eureka.client.register-with-eureka: false on a Eureka Server?",
      [
        "It prevents microservice clients from registering with this Eureka instance",
        "It stops the Eureka server from registering itself as a client in its own registry",
        "It disables the Eureka dashboard UI at /eureka",
        "It prevents the server from sending heartbeats to registered clients"
      ],
      1,
      "A Eureka Server is also a Spring Boot application that by default tries to register itself as a Eureka client. Setting register-with-eureka: false prevents this self-registration, which is correct for a standalone Eureka server that has no peer to register with."
    ),
    coding(
      "eureka-coding1",
      "Write the complete Eureka Server main class and its application.yml. The server should run on port 8761 and not register itself.",
      `package com.example.eurekaserver;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// TODO: Add the annotation that enables this app to act as a Eureka Server
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}

# TODO: Write application.yml for this Eureka server:
#   - port: 8761
#   - spring.application.name: eureka-server
#   - prevent self-registration
#   - prevent self-fetching`,
      `package com.example.eurekaserver;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}

# application.yml
server:
  port: 8761

spring:
  application:
    name: eureka-server

eureka:
  instance:
    hostname: localhost
  client:
    register-with-eureka: false
    fetch-registry: false`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. Config Server
// ─────────────────────────────────────────────
const TOPIC_CONFIG_SERVER = {
  id: "config-server",
  title: "Config Server",
  courseId: "spring-boot-advanced",
  section: "sba-spring-cloud",
  prev: "eureka-server",
  next: "feign-client",

  introduction:
    "Spring Cloud Config Server provides centralised, versioned external configuration for distributed microservices. " +
    "Instead of bundling application.properties inside each service JAR — which requires a rebuild and redeploy for every configuration change — Config Server externalises all configuration into a Git repository (or filesystem, Vault, JDBC) and serves it over HTTP. " +
    "Each microservice (the Config Client) fetches its configuration from the server at startup, allowing all services to be reconfigured without a code change or redeployment. " +
    "The Git backend means configuration history is fully tracked, changes can be reviewed via pull requests, and rollbacks are trivial. " +
    "Different environments (dev, staging, production) are supported via Spring profiles: a file named order-service-production.yml in the Git repo is automatically served only to instances running with the production profile. " +
    "Spring Cloud Bus (backed by RabbitMQ or Kafka) can propagate configuration refresh events to all running instances simultaneously, enabling live configuration updates without restarts.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Company HR Policy Portal",
    body:
      "Without a Config Server, every microservice is like an employee who has their contract terms printed and stapled into their pocket. Updating the holiday policy requires reprinting every employee's contract.\n\n" +
      "Config Server is like an HR policy portal: all policies (configuration) are stored centrally and versioned. When an employee (microservice) starts, they fetch the policies that apply to their role and department (profile). If HR updates a policy, they publish the change once and all affected employees see it — no need to reprint anything.\n\n" +
      "The Git repository backing Config Server is like the policy portal's audit trail: every change is recorded, who made it, when, and why."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Creating the Config Server",
      explanation:
        "Add spring-cloud-config-server and annotate the main class with @EnableConfigServer. " +
        "Point the server at a Git repository that contains the configuration files for all services.",
      code: `<!-- pom.xml for config-server project -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-config-server</artifactId>
</dependency>

// Main class
package com.example.configserver;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.config.server.EnableConfigServer;

@SpringBootApplication
@EnableConfigServer     // activates the /config REST endpoints
public class ConfigServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(ConfigServerApplication.class, args);
    }
}

# application.yml (config-server)
server:
  port: 8888   # standard Spring Cloud Config port

spring:
  application:
    name: config-server
  cloud:
    config:
      server:
        git:
          uri: https://github.com/your-org/microservices-config
          default-label: main          # Git branch to read from
          clone-on-start: true         # clone repo at startup to fail fast
          search-paths: '{application}' # look in a subfolder per service name`
    },
    {
      step: 2,
      title: "Git Repository Layout and Config Files",
      explanation:
        "Config Server resolves configuration files by convention: {application}-{profile}.yml. " +
        "A file called order-service.yml is the default config for order-service across all profiles. " +
        "order-service-production.yml overrides defaults for the production profile.",
      code: `# Git repository layout (microservices-config repo):
#
# /
# ├── application.yml              ← shared config for ALL services
# ├── order-service.yml            ← default config for order-service
# ├── order-service-dev.yml        ← order-service dev overrides
# ├── order-service-production.yml ← order-service production overrides
# ├── user-service.yml
# └── user-service-production.yml

# application.yml (shared defaults for all services)
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
logging:
  level:
    root: INFO

# order-service.yml
server:
  port: 8081
spring:
  datasource:
    url: jdbc:h2:mem:orders_dev

# order-service-production.yml
spring:
  datasource:
    url: jdbc:postgresql://prod-db:5432/orders
    username: \${DB_USER}            # injected from environment variable
    password: \${DB_PASS}

# Config Server REST API (verification):
# GET http://localhost:8888/order-service/default       → order-service.yml
# GET http://localhost:8888/order-service/production    → merged production config`
    },
    {
      step: 3,
      title: "Configuring a Config Client (bootstrap.yml)",
      explanation:
        "A Config Client fetches its configuration from Config Server before the application context loads. " +
        "In Spring Boot 2.x this is done via bootstrap.yml (a special early-load config file). " +
        "In Spring Boot 3.x, spring.config.import is the preferred mechanism.",
      code: `<!-- Client pom.xml — add Config Client dependency -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-config</artifactId>
</dependency>
<!-- In Spring Boot 2.x, also add bootstrap support -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-bootstrap</artifactId>
</dependency>

# Spring Boot 2.x: src/main/resources/bootstrap.yml (order-service)
spring:
  application:
    name: order-service           # maps to order-service.yml in Git repo
  cloud:
    config:
      uri: http://localhost:8888  # Config Server address
      fail-fast: true             # fail startup if Config Server is unreachable

---
# Spring Boot 3.x: src/main/resources/application.yml (order-service)
spring:
  application:
    name: order-service
  config:
    import: "configserver:http://localhost:8888"   # SB 3 preferred approach
  cloud:
    config:
      fail-fast: true

# Refresh config at runtime without restart (add Actuator):
# POST http://localhost:8081/actuator/refresh
# (requires spring-boot-starter-actuator + management.endpoints.web.exposure.include=refresh)`
    }
  ],

  keyTakeaways: [
    "@EnableConfigServer turns a Spring Boot application into a centralised configuration server backed by Git.",
    "Configuration files follow the naming convention {application}-{profile}.yml in the Git repository.",
    "Config Clients fetch configuration at startup using bootstrap.yml (Spring Boot 2) or spring.config.import (Spring Boot 3).",
    "The Git backend provides full version history, rollback capability, and change review via pull requests.",
    "spring.cloud.config.fail-fast: true causes the client to fail immediately if Config Server is unreachable, preventing misconfigured startups.",
    "Secrets should never be stored in Git; use Spring Vault integration or environment variable placeholders for sensitive values."
  ],

  practiceQuestions: [
    mcq(
      "config-srv-mcq1",
      "Which file naming convention does Spring Cloud Config Server use to serve environment-specific configuration?",
      [
        "{application}.{profile}.properties stored in a dedicated directory per environment",
        "{application}-{profile}.yml or {application}-{profile}.properties in the repository root",
        "config/{profile}/{application}.yml nested inside environment-named folders",
        "A single config.yml with Spring profiles defined using --- separators"
      ],
      1,
      "Spring Cloud Config resolves files by convention: {application}-{profile}.yml (or .properties). For example, order-service-production.yml is served when the order-service requests the production profile. A plain {application}.yml (without profile suffix) serves as the default."
    ),
    coding(
      "config-srv-coding1",
      "Write the Config Server main class and its application.yml pointing at a Git repository at https://github.com/acme/config-repo on the main branch.",
      `package com.example.configserver;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// TODO: Add the annotation to enable this as a Spring Cloud Config Server
public class ConfigServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(ConfigServerApplication.class, args);
    }
}

# TODO: Write application.yml
#   - port: 8888
#   - spring.application.name: config-server
#   - Git URI: https://github.com/acme/config-repo
#   - branch: main`,
      `package com.example.configserver;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.config.server.EnableConfigServer;

@SpringBootApplication
@EnableConfigServer
public class ConfigServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(ConfigServerApplication.class, args);
    }
}

# application.yml
server:
  port: 8888

spring:
  application:
    name: config-server
  cloud:
    config:
      server:
        git:
          uri: https://github.com/acme/config-repo
          default-label: main
          clone-on-start: true`
    )
  ]
};

// ─────────────────────────────────────────────
// 8. Feign Client
// ─────────────────────────────────────────────
const TOPIC_FEIGN_CLIENT = {
  id: "feign-client",
  title: "Feign Client",
  courseId: "spring-boot-advanced",
  section: "sba-spring-cloud",
  prev: "config-server",
  next: "gateway-api",

  introduction:
    "Spring Cloud OpenFeign is a declarative HTTP client that generates all the HTTP plumbing from a simple annotated Java interface. " +
    "Instead of instantiating a RestTemplate or WebClient, configuring base URLs, constructing request objects, handling response deserialization, and writing error-handling boilerplate, you simply declare what the remote service looks like as a Java interface — Feign generates the implementation at runtime. " +
    "Feign integrates natively with Eureka (service names in @FeignClient are resolved via the registry), Spring Cloud LoadBalancer (client-side load balancing is automatic), and Resilience4j (circuit breakers and fallbacks). " +
    "The interface-based approach keeps the calling code clean and the contract explicit: the Feign interface serves as a client SDK that can be shared across services or kept in a shared library module. " +
    "Feign also integrates with Spring MVC annotations — the same @GetMapping, @PostMapping, @PathVariable, and @RequestBody annotations you use in controllers work identically on Feign interfaces, minimising the learning curve.",

  realWorldAnalogy: {
    title: "Real-World Analogy: A Travel Agent",
    body:
      "Calling a microservice with RestTemplate is like booking a flight yourself: you visit the airline website, fill in the departure city, destination, dates, passenger details, and payment — a lot of manual steps.\n\n" +
      "Feign is like a travel agent: you tell the agent 'Book me a return flight from London to Paris for next Monday' (call a method with parameters), and the agent handles all the HTTP plumbing — building the request, talking to the airline API, parsing the confirmation — and hands you the ticket.\n\n" +
      "The fallback mechanism is like the agent having a backup airline on speed-dial: if British Airways is unavailable, they book with EasyJet and let you know — you always get a ticket, never a crash."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Enabling and Defining a Feign Client",
      explanation:
        "Add the spring-cloud-starter-openfeign dependency, annotate the main class with @EnableFeignClients, then declare a Java interface annotated with @FeignClient. " +
        "Feign generates a proxy implementation at startup.",
      code: `<!-- pom.xml -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-openfeign</artifactId>
</dependency>

// Main class — enable Feign client scanning
package com.example.orderservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients    // scans for @FeignClient interfaces in this package
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}

// Feign client interface — declare the remote API shape
package com.example.orderservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

// "user-service" is the Eureka-registered name; Feign resolves it automatically
@FeignClient(name = "user-service")
public interface UserClient {

    @GetMapping("/api/users/{id}")
    User getUserById(@PathVariable("id") Long id);

    @GetMapping("/api/users")
    java.util.List<User> getAllUsers();

    @PostMapping("/api/users")
    User createUser(@RequestBody CreateUserRequest request);
}`
    },
    {
      step: 2,
      title: "Using a Feign Client in a Service",
      explanation:
        "Feign clients are Spring beans — inject them with @Autowired (or constructor injection) just like any other component. " +
        "Calling the interface method triggers an HTTP request; the response is automatically deserialised.",
      code: `package com.example.orderservice.service;

import com.example.orderservice.client.UserClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class OrderService {

    private final UserClient userClient;   // injected — Feign proxy under the hood

    public OrderService(UserClient userClient) {
        this.userClient = userClient;
    }

    public Order createOrder(CreateOrderRequest req) {
        // This looks like a local method call but triggers HTTP GET to user-service
        User user = userClient.getUserById(req.getUserId());

        if (user == null) {
            throw new IllegalArgumentException("User not found: " + req.getUserId());
        }

        Order order = new Order();
        order.setUserId(user.getId());
        order.setUserEmail(user.getEmail());
        order.setItems(req.getItems());
        order.setStatus(OrderStatus.PENDING);
        return orderRepository.save(order);
    }
}`
    },
    {
      step: 3,
      title: "Feign Client Fallback with Resilience4j",
      explanation:
        "A fallback class implements the Feign client interface and provides default responses when the remote service is unavailable. " +
        "Register the fallback in the @FeignClient annotation and enable Feign-CircuitBreaker integration in application.yml.",
      code: `// Fallback implementation — used when user-service is unreachable
package com.example.orderservice.client;

import org.springframework.stereotype.Component;
import java.util.Collections;
import java.util.List;

@Component
public class UserClientFallback implements UserClient {

    @Override
    public User getUserById(Long id) {
        // Return a safe default instead of propagating an exception
        User fallback = new User();
        fallback.setId(id);
        fallback.setEmail("unknown@fallback.com");
        fallback.setName("Unknown User");
        return fallback;
    }

    @Override
    public List<User> getAllUsers() {
        return Collections.emptyList();   // graceful degradation
    }

    @Override
    public User createUser(CreateUserRequest request) {
        throw new ServiceUnavailableException("User service is currently unavailable");
    }
}

// Updated @FeignClient — point fallback to the fallback class
@FeignClient(name = "user-service", fallback = UserClientFallback.class)
public interface UserClient {
    @GetMapping("/api/users/{id}")
    User getUserById(@PathVariable("id") Long id);
    // ... other methods
}

# application.yml — enable Feign circuit-breaker support
spring:
  cloud:
    openfeign:
      circuitbreaker:
        enabled: true`
    }
  ],

  keyTakeaways: [
    "@FeignClient(name = \"service-name\") on a Java interface declares a declarative HTTP client that Feign implements at runtime.",
    "@EnableFeignClients on the main class (or a @Configuration class) activates Feign proxy generation.",
    "Feign integrates with Eureka automatically — the name in @FeignClient is resolved to a real host:port via the service registry.",
    "Spring MVC annotations (@GetMapping, @PathVariable, @RequestBody) work identically on Feign interfaces and on controllers.",
    "Fallback classes implement the Feign interface and return safe defaults when the remote service fails, enabling graceful degradation.",
    "Feign eliminates RestTemplate/WebClient boilerplate — HTTP plumbing is generated, so calling code reads like normal Java method calls."
  ],

  practiceQuestions: [
    mcq(
      "feign-mcq1",
      "What annotation is required on a Spring Boot main class to activate Feign client proxy generation?",
      [
        "@EnableRestClients",
        "@EnableFeignClients",
        "@EnableDiscoveryClient",
        "@EnableCircuitBreaker"
      ],
      1,
      "@EnableFeignClients instructs Spring to scan the application packages for interfaces annotated with @FeignClient and generate proxy implementations for them at startup. Without it, no Feign proxies are created and the interfaces remain uninitialised."
    ),
    coding(
      "feign-coding1",
      "Create a Feign client interface for a ProductService that exposes GET /api/products/{id} returning a Product, and a fallback that returns a Product with name 'Unavailable'.",
      `package com.example.orderservice.client;

// TODO: Annotate this as a Feign client that calls "product-service"
// and uses ProductClientFallback as its fallback
public interface ProductClient {
    // TODO: Declare a method to GET /api/products/{id} returning Product
}

// TODO: Create the fallback class that implements ProductClient
// The fallback getUserById should return a Product with name "Unavailable"`,
      `package com.example.orderservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "product-service", fallback = ProductClientFallback.class)
public interface ProductClient {

    @GetMapping("/api/products/{id}")
    Product getProductById(@PathVariable("id") Long id);
}

@Component
class ProductClientFallback implements ProductClient {

    @Override
    public Product getProductById(Long id) {
        Product fallback = new Product();
        fallback.setId(id);
        fallback.setName("Unavailable");
        return fallback;
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 9. Gateway API
// ─────────────────────────────────────────────
const TOPIC_GATEWAY_API = {
  id: "gateway-api",
  title: "Gateway API",
  courseId: "spring-boot-advanced",
  section: "sba-spring-cloud",
  prev: "feign-client",
  next: "jwt-authentication",

  introduction:
    "Spring Cloud Gateway API goes beyond basic routing to encompass the full lifecycle of a request: predicate evaluation, pre-filters, downstream call, and post-filters. " +
    "A gateway API layer is where you implement cross-cutting concerns that should not pollute individual services: authentication and authorisation, request validation, rate limiting, request/response logging, correlation ID injection, caching, and protocol translation. " +
    "Spring Cloud Gateway is built on Spring WebFlux and Netty, making it fully reactive and capable of handling tens of thousands of concurrent connections with a handful of threads. " +
    "Each route is composed of three parts: a predicate (when should this route match?), a set of pre-filters (what should happen before the downstream call?), and a set of post-filters (what should happen with the response?). " +
    "Spring Cloud Gateway ships with over 30 built-in GatewayFilter factories — AddRequestHeader, StripPrefix, RewritePath, RequestRateLimiter, CircuitBreaker, Retry, and more — so most common requirements are met without custom code. " +
    "For bespoke logic, implementing the GatewayFilter interface or GlobalFilter provides full access to the ServerWebExchange.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Airport Security and Customs",
    body:
      "Spring Cloud Gateway's filter chain is like the journey through an airport's security and customs process.\n\n" +
      "Pre-filters are the security checkpoint: every passenger (request) must show identification (authentication), have their bags scanned (request validation), and receive a boarding pass stamp (correlation ID injection) before they are allowed to proceed to their gate (downstream service).\n\n" +
      "The downstream service is the flight itself — the actual business transaction.\n\n" +
      "Post-filters are customs on arrival: the response is inspected (logging), anything sensitive is removed from luggage (scrubbing response headers), and duty-free purchases are noted (response enrichment). Only after clearing customs does the passenger reach their final destination (the client receives the response)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "RouteLocator with Predicates and Built-in Filters",
      explanation:
        "RouteLocator provides a fluent Java API to compose routes from predicates and filter factories. " +
        "Predicates chain with .and() and .or(); multiple filters are chained with further .filters() calls.",
      code: `package com.example.gateway;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayRoutesConfig {

    @Bean
    public RouteLocator gatewayRoutes(RouteLocatorBuilder builder) {
        return builder.routes()

            // ── User Service Route ─────────────────────────────────────────
            .route("user-service", r -> r
                .path("/api/users/**")
                .and().method("GET", "POST", "PUT", "DELETE")
                .filters(f -> f
                    .addRequestHeader("X-Request-Source", "gateway")
                    .addRequestHeader("X-Correlation-Id",
                        java.util.UUID.randomUUID().toString())
                    .addResponseHeader("X-Powered-By", "Spring-Gateway")
                    .stripPrefix(0))         // keep /api/users/** path as-is
                .uri("lb://user-service"))

            // ── Order Service Route (with path rewrite) ───────────────────
            .route("order-service", r -> r
                .path("/orders/**")          // external path: /orders/
                .filters(f -> f
                    .rewritePath("/orders/(?<segment>.*)",
                                 "/api/orders/\${segment}")    // internal: /api/orders/
                    .addRequestHeader("X-Gateway-Timestamp",
                        String.valueOf(System.currentTimeMillis())))
                .uri("lb://order-service"))

            // ── Public Catalog Route (no auth, cached) ────────────────────
            .route("catalog-service", r -> r
                .path("/catalog/**")
                .and().method("GET")         // read-only — GET only
                .filters(f -> f
                    .rewritePath("/catalog/(?<segment>.*)", "/api/catalog/\${segment}")
                    .addResponseHeader("Cache-Control", "max-age=60"))
                .uri("lb://catalog-service"))
            .build();
    }
}`
    },
    {
      step: 2,
      title: "Global Filters for Cross-Cutting Concerns",
      explanation:
        "A GlobalFilter applies to every route without being explicitly listed. " +
        "Implement the GlobalFilter interface to inject correlation IDs, log request/response details, or enforce authentication globally.",
      code: `package com.example.gateway.filter;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;
import java.util.UUID;

@Component
public class CorrelationIdFilter implements GlobalFilter, Ordered {

    private static final String CORRELATION_ID_HEADER = "X-Correlation-Id";

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();

        // Reuse existing correlation ID or generate a new one
        String correlationId = request.getHeaders()
            .getFirst(CORRELATION_ID_HEADER);

        if (correlationId == null || correlationId.isBlank()) {
            correlationId = UUID.randomUUID().toString();
        }

        final String finalId = correlationId;

        // Mutate the request to add the header, then continue the chain
        ServerHttpRequest mutatedRequest = request.mutate()
            .header(CORRELATION_ID_HEADER, finalId)
            .build();

        return chain.filter(exchange.mutate().request(mutatedRequest).build())
            .then(Mono.fromRunnable(() -> {
                // Post-filter: add correlation ID to the response too
                exchange.getResponse().getHeaders()
                    .add(CORRELATION_ID_HEADER, finalId);
            }));
    }

    @Override
    public int getOrder() {
        return -1;   // run before other filters (lower = higher priority)
    }
}`
    },
    {
      step: 3,
      title: "Rate Limiting and Circuit Breaker Filters",
      explanation:
        "Spring Cloud Gateway ships with built-in RequestRateLimiter (backed by Redis) and CircuitBreaker (backed by Resilience4j) filter factories. " +
        "These protect downstream services from overload and cascading failures.",
      code: `# application.yml — rate limiting and circuit breaker via YAML

spring:
  cloud:
    gateway:
      routes:
        - id: order-service-protected
          uri: lb://order-service
          predicates:
            - Path=/api/orders/**
          filters:
            # Rate limiter: max 10 requests/second per user (Redis-backed)
            - name: RequestRateLimiter
              args:
                redis-rate-limiter.replenishRate: 10
                redis-rate-limiter.burstCapacity: 20
                key-resolver: "#{@userKeyResolver}"   # bean that extracts user key

            # Circuit breaker: open after failures, fallback to /fallback endpoint
            - name: CircuitBreaker
              args:
                name: order-service-cb
                fallbackUri: forward:/fallback/orders

            # Retry: retry up to 3 times on 5xx errors
            - name: Retry
              args:
                retries: 3
                statuses: SERVICE_UNAVAILABLE, INTERNAL_SERVER_ERROR
                methods: GET

// Fallback controller inside the gateway app
@RestController
public class FallbackController {

    @GetMapping("/fallback/orders")
    public ResponseEntity<String> ordersFallback() {
        return ResponseEntity
            .status(HttpStatus.SERVICE_UNAVAILABLE)
            .body("Order service is temporarily unavailable. Please try again later.");
    }
}

// KeyResolver bean for rate limiting by remote IP
@Bean
KeyResolver userKeyResolver() {
    return exchange -> Mono.just(
        exchange.getRequest().getRemoteAddress().getHostName()
    );
}`
    }
  ],

  keyTakeaways: [
    "RouteLocator composes routes from predicates (matching conditions) and filters (request/response transformations) using a fluent Java API.",
    "GlobalFilter implements cross-cutting logic (logging, correlation IDs, auth) that applies to every route without per-route configuration.",
    "Executing logic after the downstream call in a GlobalFilter is done with chain.filter(...).then(Mono.fromRunnable(...)).",
    "Built-in filter factories (RequestRateLimiter, CircuitBreaker, Retry, RewritePath) cover most production requirements without custom code.",
    "RewritePath filters use Java regex with named capture groups (?<segment>.*) and reference them as \${segment} in the replacement.",
    "Spring Cloud Gateway's reactive, Netty-based engine handles high-throughput routing with a small thread pool."
  ],

  practiceQuestions: [
    mcq(
      "gw-api-mcq1",
      "What is the difference between a GatewayFilter and a GlobalFilter in Spring Cloud Gateway?",
      [
        "GatewayFilter is reactive and GlobalFilter is blocking",
        "GatewayFilter is applied to a specific route; GlobalFilter is applied to every route automatically",
        "GatewayFilter handles pre-processing only; GlobalFilter handles post-processing only",
        "GatewayFilter requires Redis while GlobalFilter has no external dependencies"
      ],
      1,
      "A GatewayFilter is associated with a specific route (declared in filters() on that route). A GlobalFilter is a Spring bean that automatically applies to every request passing through the gateway, regardless of which route is matched."
    ),
    coding(
      "gw-api-coding1",
      "Implement a GlobalFilter that logs the HTTP method and path of every incoming request, and adds a response header X-Response-Status with the HTTP status code.",
      `package com.example.gateway.filter;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

// TODO: Mark as a Spring @Component
public class LoggingFilter implements GlobalFilter, Ordered {

    // TODO: Implement filter() to:
    //   1. Log the HTTP method and path of the incoming request
    //   2. Proceed down the filter chain
    //   3. After the downstream call, add response header X-Response-Status
    //      with the numeric HTTP status code

    @Override
    public int getOrder() {
        return 0;
    }
}`,
      `package com.example.gateway.filter;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
public class LoggingFilter implements GlobalFilter, Ordered {

    private static final Logger log = LoggerFactory.getLogger(LoggingFilter.class);

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        String method = exchange.getRequest().getMethod().name();
        String path   = exchange.getRequest().getURI().getPath();

        log.info("Incoming request: {} {}", method, path);

        return chain.filter(exchange)
            .then(Mono.fromRunnable(() -> {
                int status = exchange.getResponse().getStatusCode() != null
                    ? exchange.getResponse().getStatusCode().value()
                    : 0;
                exchange.getResponse().getHeaders()
                    .add("X-Response-Status", String.valueOf(status));
                log.info("Response status for {} {}: {}", method, path, status);
            }));
    }

    @Override
    public int getOrder() {
        return 0;
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────

export const SB_ADV_PART1A = {
  "spring-boot-advanced::sba-microservices::microservices-intro": TOPIC_MICROSERVICES_INTRO,
  "spring-boot-advanced::sba-microservices::monolithic-vs-ms": TOPIC_MONOLITHIC_VS_MS,
  "spring-boot-advanced::sba-microservices::service-communication": TOPIC_SERVICE_COMM,
  "spring-boot-advanced::sba-microservices::api-gateway": TOPIC_API_GATEWAY,
  "spring-boot-advanced::sba-microservices::service-discovery": TOPIC_SERVICE_DISCOVERY,
  "spring-boot-advanced::sba-spring-cloud::eureka-server": TOPIC_EUREKA_SERVER,
  "spring-boot-advanced::sba-spring-cloud::config-server": TOPIC_CONFIG_SERVER,
  "spring-boot-advanced::sba-spring-cloud::feign-client": TOPIC_FEIGN_CLIENT,
  "spring-boot-advanced::sba-spring-cloud::gateway-api": TOPIC_GATEWAY_API,
};
