// topicsAdvancedJava_part6b.js — Advanced Java: Microservices Basics
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 1. Introduction to Microservices
// ─────────────────────────────────────────────
const TOPIC_MS_INTRO = {
  id: "ms-intro",
  title: "Introduction to Microservices",
  courseId: "java-advanced",
  section: "microservices",
  prev: "api-testing",
  next: "monolith-vs-ms",

  introduction:
    "Microservices is an architectural style where an application is composed of small, independently deployable services, each owning its own data and business capability. " +
    "Instead of one large codebase, you have many focused services that communicate over well-defined APIs (usually HTTP/REST or messaging). " +
    "The 12-factor app methodology provides guiding principles — such as storing config in environment variables, stateless processes, and disposability — that make services cloud-native and operationally smooth. " +
    "Microservices shine when teams need to scale independently or deploy frequently, but they introduce distributed-systems complexity that a simple monolith avoids.",

  realWorldAnalogy: {
    title: "Restaurant Kitchen Stations",
    body:
      "A traditional restaurant has one open kitchen where every cook does everything — if the grill is busy, all orders slow down. " +
      "A microservices restaurant separates kitchen stations: grill, salads, desserts, drinks — each with its own staff, equipment, and menu section. " +
      "A station can be scaled (add more grill chefs) or upgraded independently without touching the others. " +
      "The trade-off is coordination overhead: orders must route to the right station, and a breakdown in communication between stations can delay the whole meal."
  },

  conceptSteps: [
    {
      step: 1,
      title: "What Is a Microservice?",
      explanation:
        "A microservice is a small, self-contained service that handles one business capability (e.g., Order Service, Payment Service). " +
        "Each service runs in its own process, has its own database, and is deployed independently. " +
        "Services expose APIs (REST, gRPC) so other services can call them without knowing internal implementation details.",
      code:
`// Minimal Spring Boot microservice — OrderService
@SpringBootApplication
@RestController
@RequestMapping("/orders")
public class OrderServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }

    @GetMapping("/{id}")
    public Map<String, Object> getOrder(@PathVariable Long id) {
        return Map.of("orderId", id, "status", "CONFIRMED");
    }
}`
    },
    {
      step: 2,
      title: "The 12-Factor App Principles",
      explanation:
        "The 12-factor methodology defines best practices for building cloud-native services: store config in environment variables (not code), keep processes stateless, and treat logs as event streams. " +
        "Key factors for microservices include one codebase per service, dependency isolation (build tools), and disposability (fast startup, graceful shutdown). " +
        "Following these principles makes services easy to deploy, scale, and replace in a containerised environment.",
      code:
`# application.yml — externalise ALL config (Factor III)
server:
  port: \${PORT:8081}          # read from env variable

spring:
  datasource:
    url: \${DB_URL}            # never hard-code credentials
    username: \${DB_USER}
    password: \${DB_PASS}

# Factor XI — treat logs as streams; just write to stdout
logging:
  level:
    root: INFO`
    },
    {
      step: 3,
      title: "When to Use Microservices vs Monolith",
      explanation:
        "Start with a monolith when the team is small, the domain is not well understood, or speed of initial delivery matters. " +
        "Move to microservices when different parts of the system need to scale independently, teams are large enough to own separate services, or deployment frequency is high. " +
        "A common pattern is the 'strangler fig': incrementally extract services from a monolith over time rather than rewriting everything at once.",
      code:
`// Rule of thumb — choose based on team & domain maturity

// Monolith suits:
//   - Small team (< 5 developers)
//   - Early-stage product (domain still changing)
//   - Simple deployment requirement

// Microservices suit:
//   - Independent scaling needs (e.g., checkout vs catalogue)
//   - Multiple teams owning separate capabilities
//   - Need for technology diversity per service

// Strangler Fig: route new traffic to new microservice
// while old monolith still handles legacy paths`
    }
  ],

  keyTakeaways: [
    "A microservice handles one business capability and owns its own data store.",
    "Services communicate via APIs (REST, gRPC) or message brokers, not shared databases.",
    "The 12-factor app principles guide cloud-native, operationally excellent service design.",
    "Microservices enable independent deployment and scaling of individual capabilities.",
    "They introduce distributed-systems challenges: network failures, latency, data consistency.",
    "Start with a monolith and extract services incrementally (strangler-fig pattern) when needed."
  ],

  practiceQuestions: [
    mcq(
      "ms-intro-q1",
      "Which 12-factor principle says that configuration should be stored in environment variables?",
      ["Factor I – Codebase", "Factor III – Config", "Factor VI – Processes", "Factor X – Dev/prod parity"],
      1,
      "Factor III (Config) states that configuration that varies between deployments should be stored in the environment, not in code."
    ),
    mcq(
      "ms-intro-q2",
      "In a microservices architecture, each service should ideally have:",
      ["A shared relational database with other services", "Its own dedicated data store", "A shared cache only", "No persistent storage"],
      1,
      "Database-per-service is a core microservices pattern; sharing a database creates tight coupling between services."
    ),
    coding(
      "ms-intro-c1",
      "Create a minimal Spring Boot REST controller for a `ProductService` that returns a product by ID as a Map with fields `productId` and `name`.",
      `@RestController
@RequestMapping("/products")
public class ProductController {
    // TODO: implement GET /products/{id}
}`,
      `@RestController
@RequestMapping("/products")
public class ProductController {

    @GetMapping("/{id}")
    public Map<String, Object> getProduct(@PathVariable Long id) {
        return Map.of("productId", id, "name", "Sample Product");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Monolith vs Microservices
// ─────────────────────────────────────────────
const TOPIC_MONOLITH_VS_MS = {
  id: "monolith-vs-ms",
  title: "Monolith vs Microservices",
  courseId: "java-advanced",
  section: "microservices",
  prev: "ms-intro",
  next: "service-comm",

  introduction:
    "A monolithic application packages all its functionality — UI, business logic, data access — into a single deployable unit. " +
    "Microservices split that functionality into separate services, each deployed independently. " +
    "Both styles have genuine advantages: monoliths are operationally simple and easy to develop initially; microservices provide independent scalability and technology freedom at the cost of increased operational complexity. " +
    "Understanding the trade-offs lets architects make informed decisions rather than defaulting to microservices for its own sake.",

  realWorldAnalogy: {
    title: "Swiss Army Knife vs Specialist Tools",
    body:
      "A monolith is like a Swiss army knife: everything in one package, easy to carry and use for everyday tasks. " +
      "Microservices are like a professional toolkit: each tool is purpose-built, replaceable, and optimised for its job — but you need a toolbox to organise them and know which tool to reach for. " +
      "For a camping trip, the Swiss army knife is perfect. For a professional workshop, specialist tools win. " +
      "The right choice depends on the scale and complexity of the job."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Monolith: Structure and Advantages",
      explanation:
        "In a monolith, all modules (controllers, services, repositories) live in one deployable JAR/WAR with a single database. " +
        "Advantages include simple deployment (one artifact), easier debugging (single stack trace), and low latency (in-process calls instead of HTTP). " +
        "For small teams and early-stage products, a well-structured monolith is often the fastest path to production.",
      code:
`// Monolith: all modules in one Spring Boot app
my-app/
  src/main/java/com/example/
    OrderController.java      // order REST endpoints
    PaymentService.java       // payment logic
    InventoryRepository.java  // inventory DB access
    UserService.java          // user management

// Single deployment: java -jar my-app.jar
// Single DB: spring.datasource.url=jdbc:mysql://localhost/myapp`
    },
    {
      step: 2,
      title: "Microservices: Independent Scaling and Tech Diversity",
      explanation:
        "Microservices allow each service to be scaled independently based on load — the Payment Service can run 10 instances while the User Service runs 2. " +
        "Teams can choose the best technology per service: Java for Order Service, Node.js for Notification Service, Python for ML Recommendation Service. " +
        "Each service is deployed separately, so a bug in Inventory does not require redeploying Payment.",
      code:
`// Microservices: separate deployable JARs
order-service/     → java -jar order-service.jar   (port 8081)
payment-service/   → java -jar payment-service.jar (port 8082)
inventory-service/ → node server.js                (port 8083)

// Independent scaling in docker-compose.yml:
services:
  payment-service:
    image: payment-service:latest
    deploy:
      replicas: 5      # scale only payment independently
  order-service:
    image: order-service:latest
    deploy:
      replicas: 2`
    },
    {
      step: 3,
      title: "Trade-offs: Complexity and Distributed Data",
      explanation:
        "Microservices introduce network latency, partial failure scenarios, and distributed transaction challenges that simply don't exist in a monolith. " +
        "Managing data consistency across services requires patterns like Saga or eventual consistency instead of simple database transactions. " +
        "Operational overhead increases significantly: you now need container orchestration, centralised logging, distributed tracing, and service discovery.",
      code:
`// Monolith — simple local transaction:
@Transactional
public void placeOrder(Order order) {
    orderRepo.save(order);          // same DB
    inventoryRepo.reduce(order);    // same DB, same TX
    paymentRepo.charge(order);      // atomic, rollback on failure
}

// Microservices — no shared transaction; use Saga pattern:
// 1. OrderService creates order (PENDING)
// 2. Emits OrderCreated event
// 3. InventoryService reserves stock → emits StockReserved
// 4. PaymentService charges card   → emits PaymentDone
// 5. OrderService marks CONFIRMED
// On any failure, compensating transactions roll back each step`
    }
  ],

  keyTakeaways: [
    "Monoliths are simpler to build, deploy, and debug — ideal for small teams and early projects.",
    "Microservices enable independent scaling: only the services under load need more instances.",
    "Technology diversity is possible in microservices; each service can use the best-fit stack.",
    "Distributed systems complexity (network failures, partial updates) is inherent to microservices.",
    "Distributed transactions require Saga or event-driven patterns — ACID across services is not practical.",
    "The best architecture depends on team size, domain maturity, and scaling requirements."
  ],

  practiceQuestions: [
    mcq(
      "mono-ms-q1",
      "Which of the following is an advantage of a monolithic architecture?",
      ["Independent scaling of components", "Technology diversity per module", "Simple deployment as a single artifact", "Loose coupling between modules"],
      2,
      "A monolith is deployed as a single artifact, making the build-deploy pipeline straightforward compared to orchestrating many services."
    ),
    mcq(
      "mono-ms-q2",
      "In microservices, why can't you use a single @Transactional annotation to span two services?",
      ["Spring doesn't support @Transactional", "Each service has its own database and process boundary", "Transactions only work with JPA", "Network calls are always synchronous"],
      1,
      "Each microservice owns its own database and runs in a separate process, so there is no shared transaction manager to coordinate an atomic rollback across both."
    ),
    coding(
      "mono-ms-c1",
      "Write a simple Saga-style method stub that shows three sequential service calls (createOrder, reserveStock, chargePayment) with compensating actions on failure using try/catch.",
      `public void placeOrder(Order order) {
    // TODO: call createOrder, reserveStock, chargePayment
    // On failure, compensate previously completed steps
}`,
      `public void placeOrder(Order order) {
    orderService.createOrder(order);
    try {
        inventoryService.reserveStock(order);
        try {
            paymentService.chargePayment(order);
        } catch (Exception e) {
            inventoryService.releaseStock(order); // compensate
            throw e;
        }
    } catch (Exception e) {
        orderService.cancelOrder(order.getId()); // compensate
        throw new RuntimeException("Order placement failed", e);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. Service Communication
// ─────────────────────────────────────────────
const TOPIC_SERVICE_COMM = {
  id: "service-comm",
  title: "Service Communication",
  courseId: "java-advanced",
  section: "microservices",
  prev: "monolith-vs-ms",
  next: "api-gateway",

  introduction:
    "Microservices must communicate across network boundaries, so choosing the right communication pattern is critical for reliability and performance. " +
    "Synchronous communication (REST/HTTP) is simple and immediately returns a response, but it creates tight temporal coupling — the caller waits and is affected if the callee is slow or down. " +
    "Asynchronous communication via message queues (RabbitMQ, Kafka) decouples services in time: the producer sends a message and moves on, and the consumer processes it when ready. " +
    "The Circuit Breaker pattern protects services from cascading failures when a downstream service becomes unresponsive.",

  realWorldAnalogy: {
    title: "Phone Call vs Email",
    body:
      "Synchronous REST is like a phone call: you dial, wait for an answer, get an immediate response, and hang up — but if the person is busy, you're stuck waiting. " +
      "Asynchronous messaging is like email: you write and send, then get on with other work; the recipient responds when available. " +
      "A circuit breaker is like call forwarding to voicemail: when someone is unavailable, calls automatically divert to a fallback instead of ringing forever. " +
      "Each approach has its place depending on whether you need an immediate answer or can afford to wait."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Synchronous REST with RestTemplate and FeignClient",
      explanation:
        "RestTemplate is Spring's classic HTTP client for calling other services synchronously; it maps JSON responses directly to Java objects. " +
        "FeignClient (Spring Cloud OpenFeign) is a declarative alternative — you define an interface with annotations and Spring generates the implementation, reducing boilerplate. " +
        "Both approaches block the calling thread until the downstream service responds.",
      code:
`// Option A — RestTemplate
@Service
public class OrderService {
    private final RestTemplate restTemplate;

    public Product getProduct(Long id) {
        return restTemplate.getForObject(
            "http://product-service/products/" + id, Product.class);
    }
}

// Option B — FeignClient (declarative, less boilerplate)
@FeignClient(name = "product-service")
public interface ProductClient {
    @GetMapping("/products/{id}")
    Product getProduct(@PathVariable Long id);
}`
    },
    {
      step: 2,
      title: "Asynchronous Messaging with Message Queues",
      explanation:
        "With asynchronous messaging, the producer publishes a message to a broker (RabbitMQ, Kafka) and immediately continues without waiting for the consumer. " +
        "This decouples services in time — the consumer can be down temporarily and will process messages when it recovers. " +
        "Spring AMQP makes it easy to publish and consume RabbitMQ messages with minimal configuration.",
      code:
`// Producer — send order event to RabbitMQ
@Service
public class OrderProducer {
    @Autowired
    private RabbitTemplate rabbitTemplate;

    public void sendOrderCreated(Order order) {
        rabbitTemplate.convertAndSend(
            "order.exchange", "order.created", order);
    }
}

// Consumer — listen for order events
@Component
public class InventoryConsumer {
    @RabbitListener(queues = "inventory.queue")
    public void onOrderCreated(Order order) {
        // reserve stock asynchronously
        inventoryService.reserve(order);
    }
}`
    },
    {
      step: 3,
      title: "Circuit Breaker Pattern with Resilience4j",
      explanation:
        "A circuit breaker monitors calls to a downstream service and 'opens' (stops sending requests) when the failure rate exceeds a threshold, preventing cascading failures. " +
        "After a cooldown period the circuit moves to half-open, allowing a test request through; if successful, it closes again. " +
        "Spring Cloud Resilience4j integrates the circuit breaker via the @CircuitBreaker annotation with a fallback method.",
      code:
`@Service
public class ProductService {

    @CircuitBreaker(name = "productService",
                    fallbackMethod = "productFallback")
    public Product getProduct(Long id) {
        return productClient.getProduct(id); // may fail
    }

    // Called when circuit is open or call fails
    public Product productFallback(Long id, Exception ex) {
        return new Product(id, "Unavailable", 0.0);
    }
}`
    }
  ],

  keyTakeaways: [
    "Synchronous REST (RestTemplate / FeignClient) is simple but creates temporal coupling between services.",
    "FeignClient reduces boilerplate by letting you declare HTTP calls as annotated interface methods.",
    "Asynchronous messaging decouples services in time — producers and consumers don't need to run simultaneously.",
    "Message brokers (RabbitMQ, Kafka) act as durable buffers, absorbing spikes and providing resilience.",
    "The Circuit Breaker pattern prevents a slow or failed service from cascading failures to its callers.",
    "Choose sync for queries needing immediate responses; async for commands and event-driven workflows."
  ],

  practiceQuestions: [
    mcq(
      "svc-comm-q1",
      "Which Spring Cloud library provides the @FeignClient annotation?",
      ["Spring Cloud Gateway", "Spring Cloud OpenFeign", "Spring Cloud Sleuth", "Spring Cloud Bus"],
      1,
      "Spring Cloud OpenFeign provides the @FeignClient annotation, enabling declarative REST client definitions."
    ),
    mcq(
      "svc-comm-q2",
      "What does a Circuit Breaker do when the failure rate of downstream calls exceeds the configured threshold?",
      ["Retries the call indefinitely", "Opens the circuit and immediately calls the fallback", "Logs the error and continues", "Restarts the downstream service"],
      1,
      "When the failure rate threshold is exceeded, the circuit breaker opens and routes calls to the fallback method, preventing further load on the failing service."
    ),
    coding(
      "svc-comm-c1",
      "Write a FeignClient interface named `UserClient` that calls `GET /users/{id}` on a service named `user-service` and returns a `User` object.",
      `// TODO: declare FeignClient for user-service
public interface UserClient {
    // GET /users/{id}
}`,
      `@FeignClient(name = "user-service")
public interface UserClient {
    @GetMapping("/users/{id}")
    User getUserById(@PathVariable("id") Long id);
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
  courseId: "java-advanced",
  section: "microservices",
  prev: "service-comm",
  next: "service-discovery",

  introduction:
    "An API Gateway is a single entry point that sits in front of all microservices, routing incoming requests to the appropriate downstream service. " +
    "Instead of clients knowing the address of every service, they call one gateway URL and the gateway handles routing, authentication, rate limiting, and logging centrally. " +
    "Spring Cloud Gateway is the modern reactive replacement for the older Netflix Zuul, built on Spring WebFlux and Project Reactor. " +
    "By centralising cross-cutting concerns at the gateway, individual services stay lean and focused on their business logic.",

  realWorldAnalogy: {
    title: "Hotel Concierge",
    body:
      "Think of an API Gateway as a hotel concierge desk. Guests (clients) don't walk directly into the kitchen, laundry, or maintenance room — they talk to the concierge, who routes their request to the right department. " +
      "The concierge also checks if you're a registered guest (authentication), limits how many requests the front desk handles per hour (rate limiting), and records all interactions (logging). " +
      "Each department (microservice) focuses on its work without worrying about guest management. " +
      "Without a concierge, every guest would need a map of every department — a maintenance nightmare as services change."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Routing Requests with Spring Cloud Gateway",
      explanation:
        "Spring Cloud Gateway routes requests based on predicates (conditions such as path, method, or header). " +
        "Routes are defined in YAML or Java DSL: each route specifies a predicate and a URI to forward to. " +
        "Filters can modify requests and responses before and after forwarding.",
      code:
`# application.yml — Spring Cloud Gateway routing
spring:
  cloud:
    gateway:
      routes:
        - id: order-service
          uri: http://localhost:8081
          predicates:
            - Path=/orders/**       # forward /orders/* to OrderService
        - id: product-service
          uri: http://localhost:8082
          predicates:
            - Path=/products/**     # forward /products/* to ProductService`
    },
    {
      step: 2,
      title: "Cross-Cutting Concerns: Auth, Rate Limiting, Logging",
      explanation:
        "Gateway filters implement cross-cutting concerns once so every downstream service benefits automatically. " +
        "Common built-in filters include AddRequestHeader, RemoveResponseHeader, and RequestRateLimiter (using Redis). " +
        "Custom GlobalFilters apply to all routes and are ideal for JWT validation or centralised access logging.",
      code:
`@Component
public class AuthFilter implements GlobalFilter {

    @Override
    public Mono<Void> filter(ServerWebExchange exchange,
                             GatewayFilterChain chain) {
        String token = exchange.getRequest()
            .getHeaders().getFirst("Authorization");
        if (token == null || !isValid(token)) {
            exchange.getResponse()
                .setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }
        return chain.filter(exchange); // forward if valid
    }

    private boolean isValid(String token) {
        return token.startsWith("Bearer "); // simplified
    }
}`
    },
    {
      step: 3,
      title: "Load Balancing and Service Name Resolution",
      explanation:
        "Instead of hard-coding service URLs, Spring Cloud Gateway can use the load-balanced URI scheme (lb://) to resolve service names via a service registry like Eureka. " +
        "When a route URI starts with lb://, the gateway uses the client-side load balancer to pick a healthy instance from the registry. " +
        "This removes static IP configuration and makes routing resilient to service restarts and scaling events.",
      code:
`# Use lb:// to resolve service names dynamically via Eureka
spring:
  cloud:
    gateway:
      routes:
        - id: order-service
          uri: lb://ORDER-SERVICE   # resolved via Eureka
          predicates:
            - Path=/orders/**
          filters:
            - StripPrefix=0         # keep path as-is
        - id: product-service
          uri: lb://PRODUCT-SERVICE
          predicates:
            - Path=/products/**`
    }
  ],

  keyTakeaways: [
    "The API Gateway is the single entry point for all client requests, hiding internal service topology.",
    "Spring Cloud Gateway routes requests using predicates (path, method, header) defined in YAML or Java.",
    "Cross-cutting concerns like authentication, rate limiting, and logging are centralised at the gateway.",
    "GlobalFilters apply to every route, making them ideal for JWT validation and access logging.",
    "The lb:// URI scheme integrates with Eureka so the gateway resolves service names dynamically.",
    "Centralising concerns at the gateway keeps individual microservices lean and focused on business logic."
  ],

  practiceQuestions: [
    mcq(
      "api-gw-q1",
      "What is the purpose of a predicate in Spring Cloud Gateway routing?",
      ["To transform the response body", "To define conditions that must match for a route to apply", "To authenticate the request", "To select which filter to apply"],
      1,
      "Predicates define matching conditions (e.g., Path=/orders/**) that must be true for the route to forward the request to its configured URI."
    ),
    mcq(
      "api-gw-q2",
      "When a Spring Cloud Gateway route URI is set to `lb://ORDER-SERVICE`, what does `lb://` indicate?",
      ["Load from a local filesystem", "Use client-side load balancing with service name resolution", "Long-polling mode", "Local broadcast"],
      1,
      "The lb:// scheme instructs the gateway to use the load balancer (e.g., Spring Cloud LoadBalancer with Eureka) to resolve ORDER-SERVICE to an actual host:port."
    ),
    coding(
      "api-gw-c1",
      "Write a Spring Cloud Gateway YAML route that forwards all requests to `/inventory/**` to the service registered as `INVENTORY-SERVICE` in Eureka, using load balancing.",
      `# application.yml
spring:
  cloud:
    gateway:
      routes:
        # TODO: add route for inventory service`,
      `# application.yml
spring:
  cloud:
    gateway:
      routes:
        - id: inventory-service
          uri: lb://INVENTORY-SERVICE
          predicates:
            - Path=/inventory/**`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. Service Discovery
// ─────────────────────────────────────────────
const TOPIC_SERVICE_DISCOVERY = {
  id: "service-discovery",
  title: "Service Discovery",
  courseId: "java-advanced",
  section: "microservices",
  prev: "api-gateway",
  next: "load-balancing",

  introduction:
    "In a dynamic microservices environment, services start, stop, and scale constantly — hard-coding IP addresses is impractical. " +
    "Service discovery solves this: each service registers itself with a central registry (Eureka Server) when it starts, and clients query the registry to find available instances rather than using static addresses. " +
    "Netflix Eureka, integrated via Spring Cloud Netflix, is the most widely used service registry in the Spring ecosystem. " +
    "It provides server-side registration, client-side querying, and self-preservation mode to handle network partitions gracefully.",

  realWorldAnalogy: {
    title: "Phone Directory",
    body:
      "Before dynamic service discovery, finding a service was like memorising everyone's home address. " +
      "Eureka is like a live phone directory: when a service starts, it registers its name and address with the directory. " +
      "When a client needs to call that service, it looks up the name and gets the current address — no memorisation required. " +
      "If a service moves (new IP after restart), it updates its entry; the directory always has the latest information."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Setting Up a Eureka Server",
      explanation:
        "A Eureka Server is a standalone Spring Boot application annotated with @EnableEurekaServer. " +
        "It provides a REST API and a dashboard (default port 8761) where services register and clients query. " +
        "Add the spring-cloud-starter-netflix-eureka-server dependency and configure it to not register itself.",
      code:
`// EurekaServerApplication.java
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
eureka:
  client:
    register-with-eureka: false  # server does not register itself
    fetch-registry: false`
    },
    {
      step: 2,
      title: "Registering a Service with @EnableDiscoveryClient",
      explanation:
        "A microservice registers with Eureka by adding the eureka-client dependency and annotating the main class with @EnableDiscoveryClient (or relying on auto-configuration). " +
        "The service name defined in spring.application.name becomes the registered name clients use to look it up. " +
        "Eureka clients send heartbeats every 30 seconds; if a service stops sending heartbeats, Eureka removes it from the registry.",
      code:
`// OrderServiceApplication.java
@SpringBootApplication
@EnableDiscoveryClient
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}

# application.yml
spring:
  application:
    name: ORDER-SERVICE        # registered name in Eureka
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/`
    },
    {
      step: 3,
      title: "Why Dynamic Registration Matters",
      explanation:
        "Without dynamic registration, every service URL must be manually updated in configuration files whenever an instance restarts with a new IP or port. " +
        "With Eureka, scaling up adds new instances that self-register; scaling down removes instances as they deregister or miss heartbeats. " +
        "This enables zero-configuration horizontal scaling and is essential for container-based deployments where IPs change frequently.",
      code:
`// DiscoveryClient — programmatically query the registry
@Autowired
private DiscoveryClient discoveryClient;

public void listInstances() {
    List<ServiceInstance> instances =
        discoveryClient.getInstances("PRODUCT-SERVICE");

    for (ServiceInstance inst : instances) {
        System.out.println(
            inst.getServiceId() + " @ " + inst.getUri());
        // e.g. PRODUCT-SERVICE @ http://192.168.1.10:8082
    }
}`
    }
  ],

  keyTakeaways: [
    "Service discovery replaces hard-coded IPs with a live registry that tracks service locations dynamically.",
    "@EnableEurekaServer turns a Spring Boot app into a Eureka registry server, usually on port 8761.",
    "@EnableDiscoveryClient registers a microservice with Eureka on startup using spring.application.name.",
    "Eureka clients send heartbeats every 30 seconds; missing heartbeats trigger removal from the registry.",
    "DiscoveryClient lets code programmatically query the registry for available service instances.",
    "Dynamic registration is essential for containerised deployments where service IPs change on every restart."
  ],

  practiceQuestions: [
    mcq(
      "svc-disc-q1",
      "Which annotation is used to designate a Spring Boot application as a Eureka Server?",
      ["@EnableDiscoveryClient", "@EnableEurekaClient", "@EnableEurekaServer", "@EnableServiceRegistry"],
      2,
      "@EnableEurekaServer activates the Netflix Eureka Server behaviour, exposing the registry REST API and dashboard."
    ),
    mcq(
      "svc-disc-q2",
      "How does Eureka detect that a registered service has gone down?",
      ["It pings the service's /health endpoint every second", "The service sends a deregister request on shutdown only", "The service sends heartbeats; missing heartbeats trigger removal", "A DNS TTL expires automatically"],
      2,
      "Eureka clients send heartbeat requests every 30 seconds. If Eureka misses a configured number of consecutive heartbeats, it removes the instance from the registry."
    ),
    coding(
      "svc-disc-c1",
      "Configure a Spring Boot microservice named `PAYMENT-SERVICE` to register with a Eureka server running at `http://localhost:8761/eureka/` (application.yml only).",
      `# application.yml
spring:
  application:
    name: # TODO
eureka:
  client:
    service-url:
      defaultZone: # TODO`,
      `# application.yml
spring:
  application:
    name: PAYMENT-SERVICE
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. Load Balancing
// ─────────────────────────────────────────────
const TOPIC_LOAD_BALANCING = {
  id: "load-balancing",
  title: "Load Balancing",
  courseId: "java-advanced",
  section: "microservices",
  prev: "service-discovery",
  next: "maven-intro",

  introduction:
    "Load balancing distributes incoming requests across multiple instances of a service to prevent any single instance from becoming a bottleneck. " +
    "In a microservices context, client-side load balancing is preferred: the calling service queries the Eureka registry, retrieves all healthy instances, and picks one using a balancing algorithm — no dedicated load-balancer infrastructure needed. " +
    "Spring Cloud LoadBalancer (the modern replacement for Netflix Ribbon) provides client-side load balancing with round-robin as the default strategy. " +
    "Health checks ensure that only healthy instances receive traffic, automatically routing around failed or slow instances.",

  realWorldAnalogy: {
    title: "Checkout Lanes at a Supermarket",
    body:
      "Imagine a supermarket with multiple checkout lanes. A load balancer is like a floor manager who watches the lanes and directs each new customer to the lane with the shortest queue. " +
      "Round-robin is like the manager sending customers to lanes in strict rotation: lane 1, lane 2, lane 3, lane 1 again. " +
      "Health checks are the manager closing a lane if the cashier is on break — new customers don't get directed there until the cashier returns. " +
      "Client-side load balancing means each customer has a copy of the manager's instructions and can make the decision themselves, without a single manager being a bottleneck."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Client-Side Load Balancing with Spring Cloud LoadBalancer",
      explanation:
        "Spring Cloud LoadBalancer is included via the spring-cloud-starter-loadbalancer dependency and integrates automatically with Eureka-registered services. " +
        "Annotate a RestTemplate or WebClient bean with @LoadBalanced so the framework intercepts requests and resolves service names to instances. " +
        "The default strategy is round-robin, distributing requests evenly across all healthy instances.",
      code:
`@Configuration
public class AppConfig {

    @Bean
    @LoadBalanced  // enables client-side load balancing
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

@Service
public class OrderService {
    @Autowired
    private RestTemplate restTemplate;

    public Product getProduct(Long id) {
        // "PRODUCT-SERVICE" is resolved to a real host:port via Eureka
        return restTemplate.getForObject(
            "http://PRODUCT-SERVICE/products/" + id, Product.class);
    }
}`
    },
    {
      step: 2,
      title: "Round-Robin Strategy and Custom Load Balancing",
      explanation:
        "The default RoundRobinLoadBalancer cycles through registered instances in order, giving each instance an equal share of traffic. " +
        "Custom strategies can be defined by implementing ReactorServiceInstanceLoadBalancer and registering it as a bean. " +
        "Random selection and weighted strategies are alternatives for cases where instances have unequal capacity.",
      code:
`// Custom load balancer — random selection
@Configuration
@LoadBalancerClient(name = "PRODUCT-SERVICE",
                    configuration = RandomLBConfig.class)
public class RandomLBConfig {

    @Bean
    ReactorLoadBalancer<ServiceInstance> randomLoadBalancer(
            Environment env,
            LoadBalancerClientFactory factory) {
        String name = env.getProperty(
            LoadBalancerClientFactory.PROPERTY_NAME);
        return new RandomLoadBalancer(
            factory.getLazyProvider(name,
                ServiceInstanceListSupplier.class), name);
    }
}`
    },
    {
      step: 3,
      title: "Health Checks and Instance Removal",
      explanation:
        "Health checks ensure load balancers only route to healthy instances. Spring Boot Actuator exposes /actuator/health, which Eureka uses to detect unhealthy services. " +
        "When an instance fails its health check or stops sending heartbeats, Eureka marks it DOWN and load balancers stop sending it traffic. " +
        "Combining health checks with load balancing gives automatic fault tolerance without manual intervention.",
      code:
`# application.yml — enable Actuator health endpoint
management:
  endpoints:
    web:
      exposure:
        include: health, info
  endpoint:
    health:
      show-details: always

# Eureka uses /actuator/health to determine instance status
# Unhealthy instances are marked DOWN and excluded from routing

eureka:
  instance:
    health-check-url-path: /actuator/health
    lease-renewal-interval-in-seconds: 10`
    }
  ],

  keyTakeaways: [
    "Client-side load balancing lets the calling service pick an instance without a dedicated load-balancer proxy.",
    "@LoadBalanced on a RestTemplate or WebClient bean enables automatic instance resolution via Eureka.",
    "Spring Cloud LoadBalancer uses round-robin by default, distributing traffic evenly across instances.",
    "Custom load balancing strategies (random, weighted) can be registered per service via @LoadBalancerClient.",
    "Spring Boot Actuator's /actuator/health endpoint is used by Eureka to detect and remove unhealthy instances.",
    "Combining Eureka, Spring Cloud LoadBalancer, and health checks provides automatic, zero-config fault tolerance."
  ],

  practiceQuestions: [
    mcq(
      "lb-q1",
      "What does the @LoadBalanced annotation do when placed on a RestTemplate bean?",
      ["Enables caching of responses", "Intercepts requests and resolves service names to actual instance addresses", "Adds retry logic automatically", "Registers the bean with Eureka"],
      1,
      "@LoadBalanced instructs Spring Cloud LoadBalancer to intercept outgoing HTTP calls and replace service name URIs (like http://ORDER-SERVICE/...) with real host:port values from the registry."
    ),
    mcq(
      "lb-q2",
      "Which load balancing strategy does Spring Cloud LoadBalancer use by default?",
      ["Random", "Least connections", "Round-robin", "Weighted response time"],
      2,
      "Spring Cloud LoadBalancer's default strategy is RoundRobinLoadBalancer, which cycles through registered instances in order to distribute load evenly."
    ),
    coding(
      "lb-c1",
      "Configure a @LoadBalanced RestTemplate bean in a @Configuration class and use it in a `UserService` to call `GET http://USER-SERVICE/users/{id}` returning a `User` object.",
      `@Configuration
public class AppConfig {
    // TODO: declare load-balanced RestTemplate
}

@Service
public class UserService {
    // TODO: use restTemplate to call USER-SERVICE
    public User getUser(Long id) { return null; }
}`,
      `@Configuration
public class AppConfig {
    @Bean
    @LoadBalanced
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

@Service
public class UserService {
    @Autowired
    private RestTemplate restTemplate;

    public User getUser(Long id) {
        return restTemplate.getForObject(
            "http://USER-SERVICE/users/" + id, User.class);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export map
// ─────────────────────────────────────────────
export const ADV_JAVA_PART6B = {
  "java-advanced::microservices::ms-intro":          TOPIC_MS_INTRO,
  "java-advanced::microservices::monolith-vs-ms":    TOPIC_MONOLITH_VS_MS,
  "java-advanced::microservices::service-comm":      TOPIC_SERVICE_COMM,
  "java-advanced::microservices::api-gateway":       TOPIC_API_GATEWAY,
  "java-advanced::microservices::service-discovery": TOPIC_SERVICE_DISCOVERY,
  "java-advanced::microservices::load-balancing":    TOPIC_LOAD_BALANCING,
};
