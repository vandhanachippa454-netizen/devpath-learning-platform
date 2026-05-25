// topicsSpringBootAdvanced_part3b.js — Spring Boot Advanced: Sections 11–12
const mcq = (id, q, opts, ans, exp) => ({ type: "mcq", id, question: q, options: opts, answer: ans, explanation: exp });
const coding = (id, q, starter, solution) => ({ type: "coding", id, question: q, starterCode: starter, sampleSolution: solution });

// ─────────────────────────────────────────────
// SECTION 11 — sba-reactive
// ─────────────────────────────────────────────

// 1. Spring WebFlux
// ─────────────────────────────────────────────
const TOPIC_SPRING_WEBFLUX = {
  id: "spring-webflux",
  title: "Spring WebFlux",
  courseId: "spring-boot-advanced",
  section: "sba-reactive",
  prev: "api-testing-adv",
  next: "mono-flux",

  introduction:
    "Spring WebFlux is Spring's reactive web framework, introduced in Spring 5 as a non-blocking alternative to Spring MVC. " +
    "It is built on Project Reactor and runs on the Netty event loop (or Servlet 3.1+ containers) instead of a thread-per-request model. " +
    "A single thread handles many concurrent requests by suspending and resuming I/O-bound work — making WebFlux ideal for microservices that perform many upstream HTTP calls, database queries, or stream processing. " +
    "WebFlux offers two programming models: the annotated controller model (familiar @RestController with Mono/Flux return types) and the functional RouterFunction model (explicit route declarations). " +
    "When comparing with Spring MVC: MVC is blocking and simpler for CRUD workloads; WebFlux shines when you need high concurrency with limited threads, server-sent events, or streaming responses.",

  realWorldAnalogy: {
    title: "Restaurant with a Single Talented Waiter",
    body:
      "A traditional Spring MVC restaurant hires one waiter per table: when a customer orders (HTTP request), the waiter stands at the kitchen hatch waiting until the food is ready (blocking I/O) before moving on. " +
      "A WebFlux restaurant has a single highly efficient waiter who takes an order from table 1, then immediately serves water at table 2, then checks if table 3's order is ready — never standing idle. " +
      "When the kitchen signals that table 1's food is done (async callback), the waiter delivers it. " +
      "Far fewer waiters (threads) can serve far more tables (concurrent requests) because they never block."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Annotated Reactive Controller with Mono<T> and Flux<T>",
      explanation:
        "A WebFlux annotated controller looks almost identical to a Spring MVC controller but returns Mono<T> (0 or 1 element) or Flux<T> (0..N elements) instead of plain objects or collections. " +
        "Spring subscribes to the returned publisher, writes the result as JSON, and releases the thread immediately — no blocking while waiting for data. " +
        "Add spring-boot-starter-webflux to your dependencies to switch from MVC to WebFlux.",
      code:
`import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductRepository repository; // R2DBC reactive repo

    ProductController(ProductRepository repository) {
        this.repository = repository;
    }

    // Returns a single product — Mono wraps 0 or 1 result
    @GetMapping("/{id}")
    public Mono<Product> getById(@PathVariable Long id) {
        return repository.findById(id)
            .switchIfEmpty(Mono.error(
                new ResponseStatusException(HttpStatus.NOT_FOUND)));
    }

    // Returns all products as a stream — Flux wraps 0..N results
    @GetMapping
    public Flux<Product> getAll() {
        return repository.findAll();
    }

    // Create — returns Mono of created entity with 201 status
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<Product> create(@RequestBody Mono<Product> productMono) {
        return productMono.flatMap(repository::save);
    }

    // Server-Sent Events streaming endpoint
    @GetMapping(value = "/stream",
                produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<Product> streamProducts() {
        return repository.findAll()
            .delayElements(Duration.ofMillis(200));  // simulate real-time stream
    }
}`
    },
    {
      step: 2,
      title: "WebClient for Non-Blocking HTTP Calls",
      explanation:
        "WebClient is the reactive, non-blocking replacement for RestTemplate. " +
        "It is fluent, supports streaming, and integrates naturally with Reactor's Mono/Flux pipelines. " +
        "Use WebClient.builder() to configure base URL, default headers, and codecs. " +
        "Calling .retrieve().bodyToMono(Type.class) initiates a non-blocking HTTP request — the calling thread is released and resumes only when the response arrives.",
      code:
`import org.springframework.web.reactive.function.client.WebClient;

@Service
public class ExchangeRateService {

    private final WebClient webClient;

    ExchangeRateService(WebClient.Builder builder) {
        this.webClient = builder
            .baseUrl("https://api.exchangerate-api.com/v4")
            .defaultHeader(HttpHeaders.ACCEPT, MediaType.APPLICATION_JSON_VALUE)
            .build();
    }

    // Single non-blocking HTTP GET — returns Mono
    public Mono<ExchangeRateResponse> getRate(String base, String target) {
        return webClient.get()
            .uri("/latest/{base}", base)
            .retrieve()
            .onStatus(HttpStatusCode::is4xxClientError,
                resp -> Mono.error(new CurrencyNotFoundException(base)))
            .onStatus(HttpStatusCode::is5xxServerError,
                resp -> Mono.error(new ExchangeApiUnavailableException()))
            .bodyToMono(ExchangeRateResponse.class)
            .map(resp -> filterTarget(resp, target));
    }

    // Combine multiple parallel calls — zip waits for both
    public Mono<RatePair> getRatePair(String base) {
        Mono<ExchangeRateResponse> usdRate = getRate(base, "USD");
        Mono<ExchangeRateResponse> eurRate = getRate(base, "EUR");

        return Mono.zip(usdRate, eurRate,
            (usd, eur) -> new RatePair(usd.getRate(), eur.getRate()));
    }

    private ExchangeRateResponse filterTarget(ExchangeRateResponse resp, String target) {
        // extract only the required target currency
        return new ExchangeRateResponse(resp.getRates().get(target));
    }
}`
    },
    {
      step: 3,
      title: "Functional RouterFunction Endpoint Style",
      explanation:
        "The functional model separates route definitions from handler logic. " +
        "RouterFunction<ServerResponse> defines routes using route(), GET(), POST() DSL methods. " +
        "A HandlerFunction<ServerResponse> handles the request and returns Mono<ServerResponse>. " +
        "This style is more explicit and testable — routes are plain Java objects with no reflection-based magic.",
      code:
`import org.springframework.web.reactive.function.server.*;
import static org.springframework.web.reactive.function.server.RouterFunctions.route;
import static org.springframework.web.reactive.function.server.RequestPredicates.*;

// ── Handler ───────────────────────────────────────────────
@Component
public class OrderHandler {

    private final OrderRepository repository;

    OrderHandler(OrderRepository repository) {
        this.repository = repository;
    }

    public Mono<ServerResponse> getAllOrders(ServerRequest request) {
        return ServerResponse.ok()
            .contentType(MediaType.APPLICATION_JSON)
            .body(repository.findAll(), Order.class);
    }

    public Mono<ServerResponse> getOrderById(ServerRequest request) {
        Long id = Long.parseLong(request.pathVariable("id"));
        return repository.findById(id)
            .flatMap(order -> ServerResponse.ok().bodyValue(order))
            .switchIfEmpty(ServerResponse.notFound().build());
    }

    public Mono<ServerResponse> createOrder(ServerRequest request) {
        return request.bodyToMono(Order.class)
            .flatMap(repository::save)
            .flatMap(saved -> ServerResponse
                .created(URI.create("/api/orders/" + saved.getId()))
                .bodyValue(saved));
    }
}

// ── Router ────────────────────────────────────────────────
@Configuration
public class OrderRouter {

    @Bean
    public RouterFunction<ServerResponse> orderRoutes(OrderHandler handler) {
        return route(GET("/api/orders"),        handler::getAllOrders)
            .andRoute(GET("/api/orders/{id}"),  handler::getOrderById)
            .andRoute(POST("/api/orders"),      handler::createOrder);
    }
}`
    },
    {
      step: 4,
      title: "WebFlux vs Spring MVC — When to Choose Each",
      explanation:
        "Spring MVC uses a Servlet thread-per-request model — simple, debuggable, and ideal for CPU-bound or JDBC-backed CRUD APIs. " +
        "Spring WebFlux uses an event-loop model — optimal for I/O-intensive workloads, high concurrency, or streaming. " +
        "You cannot mix blocking JDBC (JPA) with WebFlux without wrapping in a Scheduler; use R2DBC instead for fully reactive database access. " +
        "Both models produce REST APIs and share most annotations; the difference is entirely in the threading model and dependency starter.",
      code:
`// ── Spring MVC (blocking) ─────────────────────────────────
// Dependency: spring-boot-starter-web (Tomcat)
// Returns: Product (plain object)
// Thread: blocked until DB query completes

@GetMapping("/mvc/{id}")
public Product getMvc(@PathVariable Long id) {
    return jpaRepository.findById(id)          // blocks thread
        .orElseThrow(ProductNotFoundException::new);
}

// ── Spring WebFlux (non-blocking) ────────────────────────
// Dependency: spring-boot-starter-webflux (Netty)
// Returns: Mono<Product>
// Thread: released immediately; resumes on DB response

@GetMapping("/reactive/{id}")
public Mono<Product> getReactive(@PathVariable Long id) {
    return r2dbcRepository.findById(id)        // non-blocking
        .switchIfEmpty(Mono.error(new ProductNotFoundException(id)));
}

// ── Mixing blocking code safely in WebFlux ────────────────
// Wrap blocking calls in a bounded thread pool to avoid
// starving the event loop

@GetMapping("/mixed/{id}")
public Mono<Product> getMixed(@PathVariable Long id) {
    return Mono.fromCallable(
            () -> jpaRepository.findById(id).orElseThrow())
        .subscribeOn(Schedulers.boundedElastic());  // offload blocking to thread pool
}`
    }
  ],

  keyTakeaways: [
    "Spring WebFlux is a non-blocking, event-loop-based reactive web framework built on Project Reactor.",
    "Controllers return Mono<T> (0-1 items) or Flux<T> (0-N items) instead of plain Java objects.",
    "WebClient replaces RestTemplate for non-blocking HTTP calls with fluent reactive API.",
    "RouterFunction + HandlerFunction provide a functional, reflection-free alternative to @RestController.",
    "Use WebFlux for I/O-heavy, high-concurrency, or streaming scenarios; MVC for simpler CRUD workloads.",
    "Never call blocking JDBC/JPA code directly on the WebFlux event loop — wrap in Schedulers.boundedElastic()."
  ],

  practiceQuestions: [
    mcq(
      "sba-webflux-q1",
      "Which WebFlux type represents a stream of zero or more asynchronous elements?",
      ["Mono<T>", "Flux<T>", "Observable<T>", "CompletableFuture<T>"],
      "Flux<T>",
      "Flux<T> represents a reactive stream of 0..N elements. Mono<T> represents a stream of 0 or 1 element. Both are Project Reactor types used in Spring WebFlux. Observable belongs to RxJava and CompletableFuture is part of the Java standard library — neither is the primary WebFlux type."
    ),
    coding(
      "sba-webflux-c1",
      "Write a Spring WebFlux @RestController for a GET /api/users endpoint that returns Flux<User> from a reactive R2DBC repository. Add a GET /api/users/{id} endpoint returning Mono<User> with a 404 if not found. Also add a WebClient-based method in a service class that fetches a user profile from an external URL 'https://jsonplaceholder.typicode.com/users/{id}' and returns Mono<ExternalUser>.",
`interface UserRepository extends ReactiveCrudRepository<User, Long> {}

// TODO: write UserController and UserProfileService
`,
`@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository repository;

    UserController(UserRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public Flux<User> getAllUsers() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Mono<User> getUserById(@PathVariable Long id) {
        return repository.findById(id)
            .switchIfEmpty(Mono.error(
                new ResponseStatusException(HttpStatus.NOT_FOUND,
                    "User " + id + " not found")));
    }
}

@Service
public class UserProfileService {

    private final WebClient webClient;

    UserProfileService(WebClient.Builder builder) {
        this.webClient = builder
            .baseUrl("https://jsonplaceholder.typicode.com")
            .build();
    }

    public Mono<ExternalUser> fetchExternalProfile(Long id) {
        return webClient.get()
            .uri("/users/{id}", id)
            .retrieve()
            .onStatus(HttpStatusCode::is4xxClientError,
                resp -> Mono.error(new ResponseStatusException(HttpStatus.NOT_FOUND)))
            .bodyToMono(ExternalUser.class);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Mono and Flux
// ─────────────────────────────────────────────
const TOPIC_MONO_FLUX = {
  id: "mono-flux",
  title: "Mono and Flux",
  courseId: "spring-boot-advanced",
  section: "sba-reactive",
  prev: "spring-webflux",
  next: "singleton-dp",

  introduction:
    "Mono and Flux are the two core reactive publisher types from Project Reactor, the reactive library that powers Spring WebFlux. " +
    "Mono<T> emits at most one item and then completes (or errors) — it models an optional single value like a database findById. " +
    "Flux<T> emits zero to many items and then completes (or errors) — it models a collection or continuous stream like findAll or a Kafka topic. " +
    "Both are lazy: nothing executes until a subscriber calls subscribe() (or Spring does it on your behalf when returning from a controller). " +
    "Reactor provides a rich operator vocabulary (map, flatMap, filter, zip, merge, concat, onErrorReturn, onErrorResume) for composing reactive pipelines without nesting callbacks. " +
    "Backpressure — the ability of a downstream consumer to signal how fast it can consume data — is built in via the Reactive Streams specification.",

  realWorldAnalogy: {
    title: "Amazon Delivery: Letter vs. Conveyor Belt",
    body:
      "Mono is like an Amazon delivery that arrives in a single parcel: you either get the package (onNext + complete) or a 'delivery failed' notice (onError). " +
      "Flux is like an airport baggage conveyor belt: bags (items) arrive one by one over time. " +
      "You react to each bag as it appears (subscriber), and the belt eventually stops (onComplete) or jams (onError). " +
      "Backpressure is the baggage carousel attendant throttling how fast bags are released based on how quickly handlers can process them — preventing the collection area from being overwhelmed."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Creating Mono and Flux with Factory Methods",
      explanation:
        "Mono.just(value) creates a Mono from a known value. Mono.empty() emits nothing. Mono.error(ex) signals an error immediately. " +
        "Flux.just(v1, v2, ...) creates a Flux from discrete values. Flux.fromIterable(list) wraps a collection. Flux.range(start, count) emits integers. Flux.interval(Duration) emits incrementing longs periodically. " +
        "These factory methods are the starting points for building reactive pipelines.",
      code:
`import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import java.time.Duration;
import java.util.List;

public class ReactorFactoryDemo {

    // ── Mono factories ────────────────────────────
    Mono<String> greeting  = Mono.just("Hello, Reactor!");
    Mono<String> empty     = Mono.empty();
    Mono<String> error     = Mono.error(new RuntimeException("oops"));
    Mono<String> deferred  = Mono.fromCallable(() -> expensiveDbCall()); // lazy

    // ── Flux factories ────────────────────────────
    Flux<String> names     = Flux.just("Alice", "Bob", "Charlie");
    Flux<Integer> numbers  = Flux.range(1, 5);          // 1, 2, 3, 4, 5
    Flux<String> fromList  = Flux.fromIterable(
        List.of("Java", "Spring", "Reactor"));
    Flux<Long> ticker      = Flux.interval(Duration.ofSeconds(1)); // 0, 1, 2, ...

    // ── Subscribe to consume ──────────────────────
    public void demonstrateSubscribe() {
        names.subscribe(
            item  -> System.out.println("Received: " + item),   // onNext
            err   -> System.err.println("Error: " + err),       // onError
            ()    -> System.out.println("Done!")                 // onComplete
        );

        numbers.subscribe(System.out::println);

        // Mono subscribe
        Mono.just(42)
            .subscribe(n -> System.out.println("Got: " + n));
    }
}`
    },
    {
      step: 2,
      title: "Operators: map, flatMap, filter, zip, merge",
      explanation:
        "map transforms each element synchronously (like Stream.map). " +
        "flatMap transforms each element into a publisher and merges results asynchronously — use it when the transformation itself is reactive (e.g., a DB call). " +
        "filter removes elements not matching a predicate. " +
        "Flux.zip(f1, f2) combines the i-th element of each flux into a Tuple. " +
        "Flux.merge(f1, f2) interleaves two fluxes as items arrive.",
      code:
`// ── map: synchronous transformation ─────────────
Flux<String> uppercased = Flux.just("alice", "bob", "charlie")
    .map(String::toUpperCase);
// emits: ALICE, BOB, CHARLIE

// ── flatMap: async transformation (order not guaranteed) ──
Flux<Order> orders = Flux.just(1L, 2L, 3L)
    .flatMap(id -> orderRepository.findById(id));  // parallel DB lookups

// ── concatMap: sequential flatMap (preserves order) ──────
Flux<Order> orderedOrders = Flux.just(1L, 2L, 3L)
    .concatMap(id -> orderRepository.findById(id));

// ── filter ───────────────────────────────────────
Flux<Product> expensive = Flux.fromIterable(products)
    .filter(p -> p.getPrice() > 100.0);

// ── zip: combine element-by-element ─────────────
Mono<UserProfile> combined = Mono.zip(
    userRepository.findById(userId),
    addressRepository.findByUserId(userId),
    (user, address) -> new UserProfile(user, address)
);

// ── merge: interleave two flux streams ───────────
Flux<Event> allEvents = Flux.merge(
    clickEventFlux,
    keyPressEventFlux
);

// ── Chaining operators in a real service ─────────
public Flux<ProductDto> getActiveExpensiveProducts() {
    return productRepository.findAll()          // Flux<Product>
        .filter(Product::isActive)              // keep active ones
        .filter(p -> p.getPrice() > 50.0)       // keep expensive ones
        .map(p -> new ProductDto(p.getId(),     // transform to DTO
                                 p.getName(),
                                 p.getPrice()))
        .take(20);                              // limit to first 20
}`
    },
    {
      step: 3,
      title: "Error Handling: onErrorReturn, onErrorResume",
      explanation:
        "onErrorReturn(fallback) emits a default value when the upstream signals an error and then completes normally. " +
        "onErrorResume(fn) switches to a fallback publisher — useful for retrying with a different source or returning cached data. " +
        "retry(n) re-subscribes to the upstream up to n times on error. " +
        "doOnError logs or records the error without consuming it (the error still propagates).",
      code:
`// ── onErrorReturn: emit fallback value on error ─────────
Mono<Product> product = productRepository.findById(99L)
    .onErrorReturn(new Product(0L, "Unknown", 0.0));
// If repository throws → emits the fallback Product

// ── onErrorResume: switch to fallback publisher ──────────
Mono<Product> withCacheFallback = productRepository.findById(id)
    .onErrorResume(ex -> {
        log.warn("DB unavailable, serving from cache: {}", ex.getMessage());
        return cacheService.findProduct(id);         // switch to cache
    });

// ── retry with delay ─────────────────────────────────────
Mono<ExchangeRate> rate = exchangeClient.fetchRate("USD")
    .retryWhen(Retry.backoff(3, Duration.ofSeconds(1))
        .maxBackoff(Duration.ofSeconds(10))
        .filter(ex -> ex instanceof ConnectException));

// ── doOnError: side-effect logging (error still propagates) ─
Flux<Order> orders = orderRepository.findAll()
    .doOnError(ex -> metricsService.incrementErrorCounter("db.read"))
    .onErrorResume(ex -> Flux.empty());   // return empty on error

// ── onErrorMap: translate exception type ─────────────────
Mono<User> user = userRepository.findById(id)
    .onErrorMap(DataAccessException.class,
        ex -> new ServiceUnavailableException("DB unavailable", ex));`
    },
    {
      step: 4,
      title: "Backpressure with Schedulers",
      explanation:
        "By default Reactor is synchronous — operators run on the thread that called subscribe(). " +
        "Schedulers.boundedElastic() is a thread pool for blocking I/O that won't starve the event loop. " +
        "subscribeOn(scheduler) moves the subscription (source execution) to a specific scheduler. " +
        "publishOn(scheduler) switches the downstream operator chain to a scheduler, leaving the source unchanged. " +
        "Flux.create() with FluxSink lets you bridge a push-based source (listener, callback API) into a reactive stream with backpressure.",
      code:
`import reactor.core.scheduler.Schedulers;

// ── subscribeOn: run the source on a thread pool ─────────
Mono<List<Product>> products = Mono
    .fromCallable(() -> jpaRepository.findAll())   // blocking JPA call
    .subscribeOn(Schedulers.boundedElastic());      // offload to thread pool
// The event loop is NOT blocked — the boundedElastic pool handles the DB

// ── publishOn: switch downstream operators to a scheduler ─
Flux.range(1, 100)
    .publishOn(Schedulers.parallel())   // downstream runs on parallel pool
    .map(i -> compute(i))              // CPU-intensive; runs on parallel pool
    .publishOn(Schedulers.boundedElastic()) // switch again for I/O
    .flatMap(result -> saveToDb(result))
    .subscribe();

// ── Bridging a callback API with backpressure ─────────────
Flux<SensorReading> sensorStream = Flux.create(sink -> {
    SensorListener listener = reading -> {
        if (sink.requestedFromDownstream() > 0) {
            sink.next(reading);            // only emit if downstream wants more
        }
    };
    sensorDevice.addListener(listener);
    sink.onDispose(() -> sensorDevice.removeListener(listener));
}, FluxSink.OverflowStrategy.BUFFER);

// ── Controlling demand with limitRate ─────────────────────
Flux<Event> controlled = eventFlux
    .limitRate(32)       // request 32 items at a time from upstream
    .delayElements(Duration.ofMillis(50));`
    }
  ],

  keyTakeaways: [
    "Mono<T> emits 0 or 1 element; Flux<T> emits 0..N elements — both are lazy until subscribed.",
    "Factory methods: Mono.just(), Mono.fromCallable(), Flux.fromIterable(), Flux.range(), Flux.interval().",
    "map is synchronous transformation; flatMap is asynchronous and merges inner publishers concurrently.",
    "onErrorReturn emits a fallback value; onErrorResume switches to a fallback publisher pipeline.",
    "Schedulers.boundedElastic() offloads blocking I/O from the event loop thread; subscribeOn() applies it to the source.",
    "Backpressure is built into the Reactive Streams spec — operators like limitRate() and FluxSink control demand."
  ],

  practiceQuestions: [
    mcq(
      "sba-mono-flux-q1",
      "Which Reactor operator should you use when each element must be transformed into another reactive publisher and results can arrive out of order?",
      ["map", "flatMap", "concatMap", "switchMap"],
      "flatMap",
      "flatMap subscribes to each inner publisher eagerly and merges results as they arrive — order is not guaranteed. concatMap subscribes sequentially and preserves order but is slower. map is synchronous (no inner publisher). switchMap cancels the previous inner publisher when a new element arrives."
    ),
    coding(
      "sba-mono-flux-c1",
      "Write a reactive service method that: (1) fetches a Flux<Order> from a reactive repository, (2) filters to keep only PENDING orders, (3) uses flatMap to enrich each order by calling a reactive userRepository.findById(order.getUserId()), (4) handles errors by logging and returning an empty Flux, (5) uses subscribeOn(Schedulers.boundedElastic()) to offload any blocking calls.",
`interface OrderRepository extends ReactiveCrudRepository<Order, Long> {
    Flux<Order> findByStatus(String status);
}
interface UserRepository extends ReactiveCrudRepository<User, Long> {}

record EnrichedOrder(Order order, User user) {}

// TODO: write OrderEnrichmentService
`,
`@Service
public class OrderEnrichmentService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;

    OrderEnrichmentService(OrderRepository orderRepository,
                           UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.userRepository  = userRepository;
    }

    public Flux<EnrichedOrder> getPendingEnrichedOrders() {
        return orderRepository.findByStatus("PENDING")
            .filter(order -> order.getUserId() != null)
            .flatMap(order -> userRepository.findById(order.getUserId())
                .map(user -> new EnrichedOrder(order, user))
                .defaultIfEmpty(new EnrichedOrder(order, null))
            )
            .doOnError(ex -> log.error("Error enriching orders: {}", ex.getMessage()))
            .onErrorResume(ex -> Flux.empty())
            .subscribeOn(Schedulers.boundedElastic());
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 12 — sba-design-patterns
// ─────────────────────────────────────────────

// 3. Singleton Design Pattern
// ─────────────────────────────────────────────
const TOPIC_SINGLETON_DP = {
  id: "singleton-dp",
  title: "Singleton Design Pattern",
  courseId: "spring-boot-advanced",
  section: "sba-design-patterns",
  prev: "mono-flux",
  next: "factory-dp",

  introduction:
    "The Singleton pattern ensures that a class has only one instance throughout the application's lifecycle and provides a global access point to it. " +
    "In Spring, all beans are singleton-scoped by default — meaning the IoC container creates exactly one instance of each bean and shares it across all components that inject it. " +
    "This makes Spring's bean management a production-grade implementation of the Singleton pattern without the common pitfalls of classic Java singletons (double-checked locking, class loader issues). " +
    "Understanding singleton scope versus prototype scope (@Scope(\"prototype\") — a new instance per injection) is essential for managing stateful vs stateless components correctly. " +
    "Eager initialisation (default) starts beans at context load; lazy initialisation (@Lazy) defers creation until first use.",

  realWorldAnalogy: {
    title: "The One Company Printer",
    body:
      "Imagine an office where every employee (component) needs to print documents. " +
      "Rather than each employee owning their own printer (new instance per use), the company has a single shared printer (singleton bean) at the copy room. " +
      "No matter which department requests it — HR, Finance, Engineering — they all get routed to the same device. " +
      "This saves resources (memory/CPU instead of physical hardware) and ensures consistent configuration (the same print settings apply everywhere). " +
      "If the printer held a 'current user document' as mutable state, sharing it across departments would cause chaos — this is why Spring singleton beans must be stateless."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Spring Beans are Singletons by Default",
      explanation:
        "@Component, @Service, @Repository, @Controller, and @Bean methods all produce singleton-scoped beans unless annotated otherwise. " +
        "Spring creates one instance at context startup, stores it in the bean registry, and injects the same reference everywhere it is needed. " +
        "You can confirm the scope with @Scope(ConfigurableBeanFactory.SCOPE_SINGLETON) — but this is the default, so the annotation is redundant.",
      code:
`import org.springframework.stereotype.Service;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;

// Default: singleton — one instance per Spring ApplicationContext
@Service
// @Scope(ConfigurableBeanFactory.SCOPE_SINGLETON) // redundant — this IS the default
public class EmailService {

    // GOOD: stateless service — safe to share as singleton
    public void sendWelcomeEmail(String to) {
        System.out.println("Sending welcome email to: " + to);
    }
}

// Prototype: new instance created every time it is injected
@Service
@Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class ReportBuilder {

    // GOOD for prototype: stateful — builds one report per usage
    private final List<String> lines = new ArrayList<>();

    public ReportBuilder addLine(String line) {
        lines.add(line);
        return this;
    }

    public String build() {
        return String.join("\n", lines);
    }
}

// Verify: inject the same singleton bean twice — both refs are identical
@Component
public class SingletonDemo {

    @Autowired EmailService ref1;
    @Autowired EmailService ref2;

    @PostConstruct
    void verify() {
        System.out.println(ref1 == ref2);  // true — same instance
    }
}`
    },
    {
      step: 2,
      title: "Thread-Safe Singleton with @Bean and Immutability",
      explanation:
        "Because a singleton bean is shared across threads, any mutable state on the bean is a concurrency bug waiting to happen. " +
        "Keep singleton beans stateless (no instance fields that change after construction) or make shared state thread-safe using AtomicLong, ConcurrentHashMap, or synchronized methods. " +
        "A @Bean method in a @Configuration class is the programmatic way to declare a singleton with explicit construction logic.",
      code:
`@Configuration
public class InfrastructureConfig {

    // Thread-safe singleton: WebClient is stateless and safe to share
    @Bean
    public WebClient webClient(WebClient.Builder builder) {
        return builder
            .baseUrl("https://api.example.com")
            .defaultHeader(HttpHeaders.ACCEPT, MediaType.APPLICATION_JSON_VALUE)
            .build();
    }

    // Thread-safe singleton counter using AtomicLong
    @Bean
    public AtomicLong requestCounter() {
        return new AtomicLong(0);
    }
}

// Stateless singleton service — safe across threads
@Service
public class PriceCalculationService {

    // No mutable instance fields — all state is local to each method call
    public double applyDiscount(double price, double discountPct) {
        return price * (1 - discountPct / 100.0);
    }

    public double calculateTax(double price, double taxRate) {
        return price * taxRate;
    }
}

// DANGEROUS: mutable state in a singleton — race condition!
@Service
public class BadSingletonService {

    private List<String> cache = new ArrayList<>(); // NOT thread-safe!

    public void addToCache(String item) {
        cache.add(item);  // concurrent adds will corrupt the list
    }

    // FIX: use CopyOnWriteArrayList or synchronize
    private final List<String> safeCache = new CopyOnWriteArrayList<>();
}`
    },
    {
      step: 3,
      title: "Eager vs Lazy Initialisation",
      explanation:
        "Spring eagerly initialises all singleton beans at application startup by default — this catches configuration errors early (fail-fast). " +
        "@Lazy on a bean or injection point defers creation until first use, reducing startup time at the cost of moving potential errors to runtime. " +
        "spring.main.lazy-initialization=true in application.properties makes all beans lazy globally — useful for test speed but not recommended for production.",
      code:
`import org.springframework.context.annotation.Lazy;

// Eager (default): created at startup — fails fast on misconfiguration
@Service
public class DatabaseHealthCheck {

    private final DataSource dataSource;

    DatabaseHealthCheck(DataSource dataSource) {
        this.dataSource = dataSource;
        validateConnection(); // runs at startup — fails early if DB is down
    }

    private void validateConnection() {
        try (Connection c = dataSource.getConnection()) {
            System.out.println("DB connection validated at startup");
        } catch (SQLException e) {
            throw new IllegalStateException("Cannot connect to database", e);
        }
    }
}

// Lazy: created on first use — useful for optional, expensive dependencies
@Service
@Lazy
public class ReportGeneratorService {

    public ReportGeneratorService() {
        // Heavy initialisation (loading templates, fonts, etc.)
        System.out.println("ReportGeneratorService initialised on first use");
    }

    public byte[] generatePdf(ReportRequest request) { /* ... */ return new byte[0]; }
}

// Injecting a lazy bean: only the proxy is injected at startup
@RestController
public class ReportController {

    private final ReportGeneratorService reportGenerator;

    ReportController(@Lazy ReportGeneratorService reportGenerator) {
        this.reportGenerator = reportGenerator; // proxy injected; no real init yet
    }

    @PostMapping("/reports")
    public ResponseEntity<byte[]> generate(@RequestBody ReportRequest req) {
        byte[] pdf = reportGenerator.generatePdf(req); // init happens HERE
        return ResponseEntity.ok().contentType(MediaType.APPLICATION_PDF).body(pdf);
    }
}

// application.properties: make ALL beans lazy (useful in tests)
// spring.main.lazy-initialization=true`
    }
  ],

  keyTakeaways: [
    "Spring beans are singleton-scoped by default — one instance shared across the entire ApplicationContext.",
    "@Scope(\"prototype\") creates a new instance for every injection point; use it for stateful, short-lived objects.",
    "Singleton beans must be stateless or use thread-safe data structures (AtomicLong, ConcurrentHashMap) for shared state.",
    "@Bean methods in @Configuration classes are the programmatic singleton declaration with full Java construction control.",
    "@Lazy defers bean initialisation to first use; spring.main.lazy-initialization=true lazifies all beans globally.",
    "Avoid mutable instance fields in singleton beans — concurrent access from multiple threads will cause data corruption."
  ],

  practiceQuestions: [
    mcq(
      "sba-singleton-q1",
      "What is the default bean scope in Spring Boot, and how many instances does the container create?",
      [
        "prototype — a new instance per injection",
        "singleton — one instance per ApplicationContext",
        "request — one instance per HTTP request",
        "session — one instance per HTTP session"
      ],
      "singleton — one instance per ApplicationContext",
      "Spring's default bean scope is singleton: the container creates exactly one instance of the bean per ApplicationContext and shares that reference everywhere the bean is injected. This matches the Singleton design pattern. Prototype, request, and session are additional scopes that create new instances in different circumstances."
    ),
    coding(
      "sba-singleton-c1",
      "Create a thread-safe singleton @Service called ConnectionPoolMonitor that tracks the number of active connections using AtomicInteger. Expose methods: acquire() (increments and returns the new count), release() (decrements), and getActive() (returns current count). Write a @Bean in a @Configuration class that configures the monitor with an initial max capacity of 10, and demonstrate that two @Autowired references point to the same instance.",
`// TODO: implement ConnectionPoolMonitor and its @Configuration
`,
`@Service
public class ConnectionPoolMonitor {

    private final AtomicInteger activeConnections = new AtomicInteger(0);
    private final int maxCapacity;

    public ConnectionPoolMonitor(int maxCapacity) {
        this.maxCapacity = maxCapacity;
    }

    public int acquire() {
        int current = activeConnections.incrementAndGet();
        if (current > maxCapacity) {
            activeConnections.decrementAndGet();
            throw new IllegalStateException("Connection pool exhausted (max: " + maxCapacity + ")");
        }
        return current;
    }

    public int release() {
        return activeConnections.updateAndGet(n -> Math.max(0, n - 1));
    }

    public int getActive() {
        return activeConnections.get();
    }
}

@Configuration
public class MonitorConfig {

    @Bean
    public ConnectionPoolMonitor connectionPoolMonitor() {
        return new ConnectionPoolMonitor(10);
    }
}

@Component
public class SingletonVerifier {

    @Autowired ConnectionPoolMonitor ref1;
    @Autowired ConnectionPoolMonitor ref2;

    @PostConstruct
    void verify() {
        System.out.println("Same instance: " + (ref1 == ref2)); // true
        ref1.acquire();
        System.out.println("Active after acquire via ref1: " + ref2.getActive()); // 1
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. Factory Design Pattern
// ─────────────────────────────────────────────
const TOPIC_FACTORY_DP = {
  id: "factory-dp",
  title: "Factory Design Pattern",
  courseId: "spring-boot-advanced",
  section: "sba-design-patterns",
  prev: "singleton-dp",
  next: "builder-dp",

  introduction:
    "The Factory pattern decouples object creation from usage: instead of instantiating a class with new, callers ask a factory to create the correct type based on context. " +
    "There are two main variants: Factory Method (a method that returns a concrete type based on parameters) and Abstract Factory (a family of related factory methods for creating groups of objects). " +
    "In Spring, @Configuration classes with @Bean methods act as factories — they centralise and control the creation of beans, deciding which implementation to wire based on profiles, properties, or conditions. " +
    "BeanFactory and ApplicationContext are Spring's built-in factory interfaces: BeanFactory is the root interface that manages bean creation and lifecycle; ApplicationContext extends it with enterprise features like event publishing and message resolution. " +
    "Understanding the Factory pattern explains why you inject interfaces rather than implementations — the factory (Spring container) selects the concrete class.",

  realWorldAnalogy: {
    title: "Car Manufacturing Plant",
    body:
      "When you order a car from a dealer (client code), you specify the model and options but you never weld the chassis yourself. " +
      "The manufacturing plant (factory) receives your spec sheet and decides which assembly line (concrete class) to use — Economy, Luxury, or Electric — based on your order. " +
      "You receive a finished Car object without knowing or caring whether it was assembled on Line A or Line B. " +
      "Spring's @Configuration class is the plant: @Bean methods are the assembly lines, and the returned beans are the finished cars delivered to whoever injected them."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Factory Method with Spring @Configuration and @Bean",
      explanation:
        "@Configuration classes in Spring are factories. Each @Bean method is a factory method that Spring calls once (singleton) and caches the result. " +
        "By injecting Environment or using @ConditionalOnProperty you can return different implementations based on configuration, effectively implementing the Factory Method pattern without the client knowing which concrete class it receives.",
      code:
`// ── Notification factory — picks implementation by config ──
public interface NotificationSender {
    void send(String to, String message);
}

@Component("emailSender")
public class EmailNotificationSender implements NotificationSender {
    public void send(String to, String message) {
        System.out.println("EMAIL to " + to + ": " + message);
    }
}

@Component("smsSender")
public class SmsNotificationSender implements NotificationSender {
    public void send(String to, String message) {
        System.out.println("SMS to " + to + ": " + message);
    }
}

// ── Factory method in @Configuration ──────────────────────
@Configuration
public class NotificationConfig {

    @Value("\${notification.channel:email}")
    private String channel;

    @Bean
    public NotificationSender notificationSender(
            @Qualifier("emailSender") NotificationSender email,
            @Qualifier("smsSender")  NotificationSender sms) {

        // Factory method: selects concrete implementation based on property
        return switch (channel.toLowerCase()) {
            case "sms"   -> sms;
            case "email" -> email;
            default      -> throw new IllegalArgumentException(
                "Unknown channel: " + channel);
        };
    }
}

// ── Client code: depends on interface, not implementation ──
@Service
public class OrderService {

    private final NotificationSender sender; // injected by factory

    OrderService(NotificationSender sender) {
        this.sender = sender;
    }

    public void placeOrder(Order order) {
        processOrder(order);
        sender.send(order.getCustomerContact(), "Your order #" + order.getId() + " is confirmed.");
    }
}`
    },
    {
      step: 2,
      title: "Abstract Factory with Spring Profiles",
      explanation:
        "Abstract Factory creates families of related objects. In Spring, @Profile is the natural Abstract Factory mechanism: a set of @Bean methods grouped under @Profile(\"prod\") creates the production family; @Profile(\"dev\") creates the development family. " +
        "Activating a profile via spring.profiles.active selects the entire family at once — the caller code never changes.",
      code:
`// ── Abstract product interfaces ────────────────────────────
public interface DataStore { void save(Object entity); }
public interface MessageBroker { void publish(String topic, Object msg); }

// ── Production family (real AWS services) ─────────────────
@Configuration
@Profile("prod")
public class ProdInfrastructureFactory {

    @Bean
    public DataStore dataStore() {
        return new DynamoDbDataStore(awsRegion, tableName); // real DynamoDB
    }

    @Bean
    public MessageBroker messageBroker() {
        return new SqsMessageBroker(sqsQueueUrl);           // real SQS
    }
}

// ── Development family (local/in-memory fakes) ────────────
@Configuration
@Profile("dev")
public class DevInfrastructureFactory {

    @Bean
    public DataStore dataStore() {
        return new InMemoryDataStore();  // no AWS needed locally
    }

    @Bean
    public MessageBroker messageBroker() {
        return new LoggingMessageBroker(); // just logs to console
    }
}

// ── Client uses interfaces — profile switches the family ──
@Service
public class EventProcessingService {

    private final DataStore dataStore;
    private final MessageBroker broker;

    EventProcessingService(DataStore dataStore, MessageBroker broker) {
        this.dataStore = dataStore;
        this.broker    = broker;
    }

    public void process(Event event) {
        dataStore.save(event);
        broker.publish("events.processed", event);
    }
}

// application-prod.properties: spring.profiles.active=prod
// application-dev.properties:  spring.profiles.active=dev`
    },
    {
      step: 3,
      title: "BeanFactory and ApplicationContext as Spring's Built-in Factory",
      explanation:
        "BeanFactory is the root Spring IoC container interface — it provides getBean(name/type) for on-demand bean retrieval. " +
        "ApplicationContext extends BeanFactory with eager initialisation, event propagation, i18n, and environment abstraction. " +
        "Programmatic getBean() is useful in legacy code or when you need to create prototype beans (new instance each call) from a singleton service — a classic factory pattern inside Spring.",
      code:
`import org.springframework.context.ApplicationContext;
import org.springframework.beans.factory.BeanFactory;

@Service
public class DynamicProcessorFactory {

    private final ApplicationContext context;

    DynamicProcessorFactory(ApplicationContext context) {
        this.context = context;
    }

    // Factory method: creates a new processor based on type string
    public OrderProcessor createProcessor(String type) {
        // getBean returns a NEW instance because OrderProcessor is @Scope("prototype")
        return switch (type) {
            case "EXPRESS"  -> context.getBean("expressProcessor",  OrderProcessor.class);
            case "STANDARD" -> context.getBean("standardProcessor", OrderProcessor.class);
            case "BULK"     -> context.getBean("bulkProcessor",     OrderProcessor.class);
            default -> throw new IllegalArgumentException("Unknown processor type: " + type);
        };
    }
}

@Component("expressProcessor")
@Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class ExpressOrderProcessor implements OrderProcessor {
    public void process(Order order) {
        System.out.println("Express processing: " + order.getId());
    }
}

@Component("standardProcessor")
@Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class StandardOrderProcessor implements OrderProcessor {
    public void process(Order order) {
        System.out.println("Standard processing: " + order.getId());
    }
}

// Usage
@RestController
public class OrderController {
    private final DynamicProcessorFactory factory;
    OrderController(DynamicProcessorFactory factory) { this.factory = factory; }

    @PostMapping("/orders/{type}")
    public ResponseEntity<Void> placeOrder(@PathVariable String type,
                                           @RequestBody Order order) {
        factory.createProcessor(type).process(order);
        return ResponseEntity.accepted().build();
    }
}`
    }
  ],

  keyTakeaways: [
    "Factory Method decouples object creation from usage — the caller depends on an interface, not a concrete class.",
    "Spring @Configuration + @Bean methods are factory methods: they centralise creation logic and control which implementation is returned.",
    "@Profile implements Abstract Factory in Spring — activating a profile selects an entire family of related beans.",
    "ApplicationContext.getBean() is programmatic factory access, especially useful for prototype-scoped beans.",
    "BeanFactory is the root IoC container; ApplicationContext adds eager init, events, i18n, and environment support.",
    "Use the Factory pattern whenever object creation involves complex logic, conditional selection, or dependency injection."
  ],

  practiceQuestions: [
    mcq(
      "sba-factory-q1",
      "Which Spring mechanism most directly implements the Abstract Factory pattern by providing a complete family of beans based on the active environment?",
      ["@Qualifier", "@ConditionalOnBean", "@Profile", "@Primary"],
      "@Profile",
      "@Profile groups @Configuration classes (or individual @Bean methods) under a named environment. Activating a profile (spring.profiles.active) selects that entire family of beans, exactly as Abstract Factory selects a family of products. @Qualifier selects a specific bean by name. @ConditionalOnBean activates based on presence of another bean. @Primary marks a default when multiple candidates exist."
    ),
    coding(
      "sba-factory-c1",
      "Implement a PaymentProcessor factory in Spring. Define a PaymentProcessor interface with process(PaymentRequest) method. Create two implementations: CreditCardProcessor and PayPalProcessor. Write a @Configuration factory that returns the correct implementation based on the property 'payment.method' (credit-card or paypal). Inject the factory-provided bean into a CheckoutService and show how the service processes a payment without knowing the concrete type.",
`public interface PaymentProcessor {
    PaymentResult process(PaymentRequest request);
}

// TODO: implement CreditCardProcessor, PayPalProcessor, PaymentConfig, CheckoutService
`,
`@Component
public class CreditCardProcessor implements PaymentProcessor {
    public PaymentResult process(PaymentRequest request) {
        System.out.println("Processing credit card: " + request.getAmount());
        return new PaymentResult("CC-" + UUID.randomUUID(), "SUCCESS");
    }
}

@Component
public class PayPalProcessor implements PaymentProcessor {
    public PaymentResult process(PaymentRequest request) {
        System.out.println("Processing PayPal: " + request.getAmount());
        return new PaymentResult("PP-" + UUID.randomUUID(), "SUCCESS");
    }
}

@Configuration
public class PaymentConfig {

    @Value("\${payment.method:credit-card}")
    private String paymentMethod;

    @Bean
    public PaymentProcessor paymentProcessor(
            CreditCardProcessor creditCard,
            PayPalProcessor payPal) {
        return switch (paymentMethod) {
            case "credit-card" -> creditCard;
            case "paypal"      -> payPal;
            default -> throw new IllegalArgumentException(
                "Unsupported payment method: " + paymentMethod);
        };
    }
}

@Service
public class CheckoutService {

    private final PaymentProcessor processor;

    CheckoutService(PaymentProcessor processor) {
        this.processor = processor;
    }

    public PaymentResult checkout(Cart cart) {
        PaymentRequest req = new PaymentRequest(cart.total(), cart.getCurrency());
        return processor.process(req);  // no knowledge of concrete type
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. Builder Design Pattern
// ─────────────────────────────────────────────
const TOPIC_BUILDER_DP = {
  id: "builder-dp",
  title: "Builder Design Pattern",
  courseId: "spring-boot-advanced",
  section: "sba-design-patterns",
  prev: "factory-dp",
  next: "circuit-breaker",

  introduction:
    "The Builder pattern separates the construction of a complex object from its representation, allowing the same construction process to produce different results. " +
    "It is ideal when an object has many optional parameters, when constructor overloads become unwieldy (the 'telescoping constructor' problem), or when immutability is desired. " +
    "In Java and Spring, Lombok's @Builder annotation generates a complete Builder implementation at compile time, eliminating boilerplate. " +
    "You can also write a manual Builder as a static inner class with chained setter methods that return `this`. " +
    "@Builder works naturally on @ConfigurationProperties classes for building config objects, and is extremely useful in test fixtures where you want to construct complex domain objects with only the fields relevant to the test.",

  realWorldAnalogy: {
    title: "Custom Sandwich Order",
    body:
      "Ordering a custom sandwich is the Builder pattern in action. " +
      "You do not pass all 15 possible ingredients in a single constructor call; instead the sandwich artist (builder) takes your instructions one step at a time: 'add bread', 'add turkey', 'add swiss cheese', 'skip onions', 'add mustard'. " +
      "Each instruction returns the same builder (the artist keeps building), and finally 'build()' assembles the finished sandwich (immutable Product). " +
      "If you tried to use a constructor: new Sandwich(bread, meat, cheese, null, mustard, null, null, ...) you would need to remember the order of 15 parameters — fragile and unreadable."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Lombok @Builder on a Domain Class",
      explanation:
        "Add Lombok's @Builder annotation to a class and it generates a static builder() method, a nested Builder inner class with a method for each field, and a build() method. " +
        "@Builder.Default lets you specify default values for optional fields. " +
        "Combine with @Value (immutable) or @Data for a concise, immutable domain object.",
      code:
`import lombok.Builder;
import lombok.Value;
import lombok.Builder.Default;

@Value           // generates final fields, getters, equals, hashCode, toString
@Builder         // generates builder() and Builder inner class
public class CreateOrderRequest {

    String customerId;
    String productId;

    @Default int quantity     = 1;                              // optional, default 1
    @Default String currency  = "USD";                          // optional
    @Default boolean express  = false;                          // optional

    String deliveryAddress;                                     // required
    String couponCode;                                          // optional, nullable
}

// Usage — only specify what you need
CreateOrderRequest order = CreateOrderRequest.builder()
    .customerId("CUST-001")
    .productId("PROD-42")
    .quantity(3)
    .deliveryAddress("123 Main St, Springfield")
    .couponCode("SAVE10")
    .build();

// Minimal — uses defaults for quantity, currency, express
CreateOrderRequest minimal = CreateOrderRequest.builder()
    .customerId("CUST-002")
    .productId("PROD-99")
    .deliveryAddress("456 Oak Ave, Shelbyville")
    .build();

System.out.println(order.getQuantity());   // 3
System.out.println(minimal.getQuantity()); // 1 (default)`
    },
    {
      step: 2,
      title: "Manual Builder Class with Chained Setters",
      explanation:
        "When you cannot use Lombok (legacy code, annotation processing issues) or need custom validation logic in build(), write the Builder manually as a static inner class. " +
        "Each setter returns `this` (the Builder), enabling method chaining. " +
        "The final build() method validates required fields and constructs the immutable Product.",
      code:
`public final class Email {

    // Immutable fields — set only via builder
    private final String from;
    private final String to;
    private final String subject;
    private final String body;
    private final List<String> cc;
    private final List<String> attachments;
    private final boolean highPriority;

    private Email(Builder builder) {
        this.from        = builder.from;
        this.to          = builder.to;
        this.subject     = builder.subject;
        this.body        = builder.body;
        this.cc          = List.copyOf(builder.cc);          // defensive copy
        this.attachments = List.copyOf(builder.attachments);
        this.highPriority = builder.highPriority;
    }

    // Getters omitted for brevity

    public static Builder builder(String from, String to) {
        return new Builder(from, to);
    }

    public static class Builder {

        // Required fields set via constructor
        private final String from;
        private final String to;

        // Optional fields with defaults
        private String subject     = "(no subject)";
        private String body        = "";
        private List<String> cc    = new ArrayList<>();
        private List<String> attachments = new ArrayList<>();
        private boolean highPriority = false;

        Builder(String from, String to) {
            Objects.requireNonNull(from, "from must not be null");
            Objects.requireNonNull(to,   "to must not be null");
            this.from = from;
            this.to   = to;
        }

        public Builder subject(String subject)         { this.subject = subject; return this; }
        public Builder body(String body)               { this.body = body;       return this; }
        public Builder cc(String... addresses)         { cc.addAll(Arrays.asList(addresses)); return this; }
        public Builder attachment(String path)         { attachments.add(path);  return this; }
        public Builder highPriority()                  { this.highPriority = true; return this; }

        public Email build() {
            if (subject.isBlank() && body.isBlank()) {
                throw new IllegalStateException("Email must have a subject or body");
            }
            return new Email(this);
        }
    }
}

// Usage
Email email = Email.builder("alice@example.com", "bob@example.com")
    .subject("Project Update")
    .body("Please review the attached report.")
    .cc("manager@example.com")
    .attachment("/reports/q4-2025.pdf")
    .highPriority()
    .build();`
    },
    {
      step: 3,
      title: "@Builder on @ConfigurationProperties and Test Fixtures",
      explanation:
        "@Builder works well on @ConfigurationProperties to programmatically construct config objects in tests without needing a real properties file. " +
        "In test fixtures, builders make it easy to create 'base' objects and then vary only the field relevant to each test — improving readability and reducing duplication.",
      code:
`// ── @Builder on @ConfigurationProperties ─────────────────
@ConfigurationProperties(prefix = "app.email")
@Builder
@Getter
public class EmailProperties {
    private String host;
    private int    port;
    @Builder.Default
    private boolean starttlsEnabled = true;
    @Builder.Default
    private int     connectionTimeout = 5000;
    private String  username;
    private String  password;
}

// ── Test fixture helpers using @Builder ───────────────────
// A reusable 'mother' object that sets sensible defaults
public class TestFixtures {

    // Default valid order — tests override only what they care about
    public static CreateOrderRequest.CreateOrderRequestBuilder defaultOrderBuilder() {
        return CreateOrderRequest.builder()
            .customerId("TEST-CUST-001")
            .productId("TEST-PROD-001")
            .quantity(1)
            .deliveryAddress("1 Test Street")
            .currency("USD");
    }
}

// Test: vary only the field under test
class OrderValidationTest {

    @Test
    void expressOrder_appliesCorrectShippingFee() {
        CreateOrderRequest req = TestFixtures.defaultOrderBuilder()
            .express(true)          // only this field differs
            .build();

        double fee = shippingService.calculateFee(req);
        assertThat(fee).isEqualTo(15.99);
    }

    @Test
    void bulkOrder_appliesVolumeDiscount() {
        CreateOrderRequest req = TestFixtures.defaultOrderBuilder()
            .quantity(50)           // only this field differs
            .build();

        double discount = pricingService.calculateDiscount(req);
        assertThat(discount).isGreaterThan(0);
    }
}`
    }
  ],

  keyTakeaways: [
    "Builder solves the telescoping constructor problem: use it when a class has many optional or complex parameters.",
    "Lombok @Builder generates builder(), a Builder inner class, and build() at compile time — zero boilerplate.",
    "@Builder.Default specifies default field values in a Lombok-generated builder.",
    "Manual builders use a static inner class with chained setters returning 'this'; build() validates and constructs.",
    "@Builder on @ConfigurationProperties makes config objects easy to create programmatically in tests.",
    "Test fixture builders (object mothers) allow tests to express only the fields relevant to each test case."
  ],

  practiceQuestions: [
    mcq(
      "sba-builder-q1",
      "What Lombok annotation would you add to specify a non-null default value for an optional field in a @Builder class?",
      ["@Default", "@Builder.Default", "@NonNull", "@Nullable"],
      "@Builder.Default",
      "@Builder.Default tells Lombok to use the field's initialiser expression as the default when the builder method is not called. Without it, Lombok ignores the field's initialiser and the field would be null/zero by default. @NonNull marks a field as required (throws NullPointerException if null). @Default is not a Lombok annotation."
    ),
    coding(
      "sba-builder-c1",
      "Create a Lombok @Builder class HttpRequest with fields: String method (required), String url (required), Map<String,String> headers (default empty map), String body (optional, nullable), int timeoutMs (default 5000), boolean followRedirects (default true). Write a @Service HttpClientService that accepts HttpRequest objects and logs the request details. Show three builder usages: a minimal GET, a POST with body and custom header, and a long-timeout request.",
`// TODO: implement HttpRequest with @Builder and HttpClientService
`,
`import lombok.Builder;
import lombok.Getter;
import lombok.Builder.Default;
import java.util.Map;
import java.util.HashMap;

@Getter
@Builder
public class HttpRequest {

    private final String method;            // required
    private final String url;               // required

    @Default
    private final Map<String, String> headers = new HashMap<>();

    private final String body;              // nullable

    @Default
    private final int timeoutMs = 5000;

    @Default
    private final boolean followRedirects = true;
}

@Service
@Slf4j
public class HttpClientService {

    public void execute(HttpRequest request) {
        log.info("[{}] {} (timeout={}ms, redirects={}) headers={} body={}",
            request.getMethod(),
            request.getUrl(),
            request.getTimeoutMs(),
            request.isFollowRedirects(),
            request.getHeaders(),
            request.getBody());
    }
}

// ── Usages ────────────────────────────────────────────────
// Minimal GET
HttpRequest getReq = HttpRequest.builder()
    .method("GET")
    .url("https://api.example.com/products")
    .build();
// timeoutMs=5000, followRedirects=true, headers={}, body=null

// POST with body and custom header
HttpRequest postReq = HttpRequest.builder()
    .method("POST")
    .url("https://api.example.com/orders")
    .header("Authorization", "Bearer token123")  // note: Map.put needed or custom builder
    .body("{\\"productId\\":42,\\"qty\\":2}")
    .build();

// Long-timeout, no redirects
HttpRequest slowReq = HttpRequest.builder()
    .method("GET")
    .url("https://slow-api.example.com/report")
    .timeoutMs(60000)
    .followRedirects(false)
    .build();`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. Circuit Breaker
// ─────────────────────────────────────────────
const TOPIC_CIRCUIT_BREAKER = {
  id: "circuit-breaker",
  title: "Circuit Breaker",
  courseId: "spring-boot-advanced",
  section: "sba-design-patterns",
  prev: "builder-dp",
  next: null,

  introduction:
    "The Circuit Breaker pattern prevents cascading failures in distributed systems by temporarily stopping calls to a failing downstream service and returning a fallback response instead. " +
    "It has three states: CLOSED (normal operation — calls pass through), OPEN (failure threshold exceeded — calls are rejected immediately, fallback returned), and HALF_OPEN (cooldown period expired — a small number of probe calls are allowed to test recovery). " +
    "Resilience4j is the recommended Circuit Breaker library for Spring Boot 3.x, replacing the retired Netflix Hystrix. " +
    "It integrates via the spring-cloud-starter-circuitbreaker-resilience4j dependency and exposes the @CircuitBreaker annotation for declarative protection. " +
    "Resilience4j also provides @Retry (automatic retries with backoff), @RateLimiter (max calls per time period), @Bulkhead (concurrent call limit), and @TimeLimiter (timeout).",

  realWorldAnalogy: {
    title: "Electrical Circuit Breaker in Your Home",
    body:
      "The electrical circuit breaker in your home fuse box works exactly like its software namesake. " +
      "During normal operation (CLOSED state) electricity flows freely to all outlets — service calls pass through. " +
      "When a short circuit or overload is detected (failure rate exceeds threshold), the breaker trips (OPEN state): it instantly cuts the circuit to prevent further damage (cascading failures), and appliances on that circuit immediately lose power (fallback responses returned). " +
      "After a cooling period, an electrician tests whether the fault is resolved by flipping the breaker halfway (HALF_OPEN): a few probe appliances are powered to see if the overload recurs. " +
      "If the test passes, the breaker fully resets (CLOSED). If it trips again (OPEN), the cooling period restarts."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@CircuitBreaker with Fallback Method",
      explanation:
        "Annotate a service method with @CircuitBreaker(name = \"serviceName\", fallbackMethod = \"fallbackName\"). " +
        "The fallback method must have the same return type and parameter list, plus a Throwable parameter at the end. " +
        "Spring AOP intercepts the call and delegates to the fallback when the circuit is OPEN or when the method throws. " +
        "Configure thresholds in application.properties using the resilience4j.circuitbreaker.instances.<name> prefix.",
      code:
`import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;

@Service
@Slf4j
public class ProductCatalogService {

    private final ExternalCatalogClient catalogClient;

    ProductCatalogService(ExternalCatalogClient catalogClient) {
        this.catalogClient = catalogClient;
    }

    // Protected method — circuit breaker wraps this call
    @CircuitBreaker(name = "catalogService", fallbackMethod = "getCatalogFallback")
    public List<Product> getCatalog(String category) {
        log.info("Calling external catalog service for category: {}", category);
        return catalogClient.fetchByCategory(category);  // may throw
    }

    // Fallback: same signature + Throwable parameter
    private List<Product> getCatalogFallback(String category, Throwable ex) {
        log.warn("Circuit breaker active for catalog [{}]: {}", category, ex.getMessage());
        // Return cached or default products
        return cachedProducts.getOrDefault(category, List.of(
            new Product("DEFAULT", "Unavailable - try later", 0.0)
        ));
    }

    private final Map<String, List<Product>> cachedProducts = new ConcurrentHashMap<>();
}

// application.properties
// resilience4j.circuitbreaker.instances.catalogService.failure-rate-threshold=50
// resilience4j.circuitbreaker.instances.catalogService.wait-duration-in-open-state=10s
// resilience4j.circuitbreaker.instances.catalogService.sliding-window-size=10
// resilience4j.circuitbreaker.instances.catalogService.permitted-number-of-calls-in-half-open-state=3`
    },
    {
      step: 2,
      title: "CircuitBreakerConfig: Thresholds and Sliding Window",
      explanation:
        "failureRateThreshold is the percentage of failed calls in the sliding window that triggers the OPEN state. " +
        "waitDurationInOpenState is how long the breaker stays OPEN before transitioning to HALF_OPEN. " +
        "slidingWindowSize is the number of calls (COUNT_BASED) or seconds (TIME_BASED) in the window used to calculate the failure rate. " +
        "You can also configure programmatically using CircuitBreakerConfig.custom() and CircuitBreakerRegistry.",
      code:
`import io.github.resilience4j.circuitbreaker.CircuitBreakerConfig;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import java.time.Duration;

@Configuration
public class ResilienceConfig {

    @Bean
    public CircuitBreakerRegistry circuitBreakerRegistry() {

        CircuitBreakerConfig config = CircuitBreakerConfig.custom()
            // Open when 50%+ of last 10 calls fail
            .failureRateThreshold(50.0f)
            // Stay OPEN for 10 seconds
            .waitDurationInOpenState(Duration.ofSeconds(10))
            // Use a count-based sliding window of 10 calls
            .slidingWindowType(CircuitBreakerConfig.SlidingWindowType.COUNT_BASED)
            .slidingWindowSize(10)
            // Allow 3 probe calls in HALF_OPEN before deciding
            .permittedNumberOfCallsInHalfOpenState(3)
            // Minimum number of calls before failure rate is calculated
            .minimumNumberOfCalls(5)
            // Also count slow calls (> 2s) as failures
            .slowCallDurationThreshold(Duration.ofSeconds(2))
            .slowCallRateThreshold(80.0f)
            // Which exceptions count as failures
            .recordExceptions(IOException.class, TimeoutException.class)
            // Which exceptions to ignore (not counted as failures)
            .ignoreExceptions(BusinessValidationException.class)
            .build();

        return CircuitBreakerRegistry.of(config);
    }
}

// Programmatic usage with the registry
@Service
public class PaymentGatewayService {

    private final CircuitBreaker circuitBreaker;
    private final PaymentGatewayClient client;

    PaymentGatewayService(CircuitBreakerRegistry registry,
                          PaymentGatewayClient client) {
        this.circuitBreaker = registry.circuitBreaker("paymentGateway");
        this.client         = client;
    }

    public PaymentResult charge(PaymentRequest request) {
        return circuitBreaker.executeSupplier(
            () -> client.charge(request)  // protected call
        );
    }
}`
    },
    {
      step: 3,
      title: "@Retry and @RateLimiter",
      explanation:
        "@Retry automatically retries a failed method call a configurable number of times with optional backoff. " +
        "Use it for transient failures (network blip, temporary DB unavailability) that self-heal quickly. " +
        "@RateLimiter limits how many calls can be made to a method per time period, protecting downstream services from being overwhelmed. " +
        "Both annotations can be stacked with @CircuitBreaker — Resilience4j applies them in a configurable order.",
      code:
`import io.github.resilience4j.retry.annotation.Retry;
import io.github.resilience4j.ratelimiter.annotation.RateLimiter;

@Service
@Slf4j
public class InventoryService {

    private final WarehouseApiClient warehouseClient;

    InventoryService(WarehouseApiClient warehouseClient) {
        this.warehouseClient = warehouseClient;
    }

    // Retry up to 3 times before declaring failure
    @Retry(name = "warehouseRetry", fallbackMethod = "inventoryFallback")
    @CircuitBreaker(name = "warehouseCircuit", fallbackMethod = "inventoryFallback")
    public StockLevel checkStock(String sku) {
        log.info("Checking stock for SKU: {}", sku);
        return warehouseClient.getStock(sku);
    }

    // Rate limited: max 10 calls per second
    @RateLimiter(name = "warehouseRateLimit", fallbackMethod = "rateLimitFallback")
    public StockLevel checkStockRateLimited(String sku) {
        return warehouseClient.getStock(sku);
    }

    private StockLevel inventoryFallback(String sku, Throwable ex) {
        log.error("Inventory check failed for SKU {}: {}", sku, ex.getMessage());
        return StockLevel.UNKNOWN;
    }

    private StockLevel rateLimitFallback(String sku, Throwable ex) {
        log.warn("Rate limit exceeded for SKU {}: {}", sku, ex.getMessage());
        return StockLevel.THROTTLED;
    }
}

// application.properties — Retry config
// resilience4j.retry.instances.warehouseRetry.max-attempts=3
// resilience4j.retry.instances.warehouseRetry.wait-duration=500ms
// resilience4j.retry.instances.warehouseRetry.retry-exceptions=java.io.IOException

// application.properties — RateLimiter config
// resilience4j.ratelimiter.instances.warehouseRateLimit.limit-for-period=10
// resilience4j.ratelimiter.instances.warehouseRateLimit.limit-refresh-period=1s
// resilience4j.ratelimiter.instances.warehouseRateLimit.timeout-duration=0s

// ── Circuit Breaker state listener for monitoring ─────────
@Component
public class CircuitBreakerEventListener {

    @EventListener
    public void onStateChange(CircuitBreakerOnStateTransitionEvent event) {
        log.warn("Circuit breaker [{}] transitioned: {} -> {}",
            event.getCircuitBreakerName(),
            event.getStateTransition().getFromState(),
            event.getStateTransition().getToState());
    }
}`
    }
  ],

  keyTakeaways: [
    "Circuit Breaker has three states: CLOSED (normal), OPEN (failing fast), HALF_OPEN (testing recovery).",
    "@CircuitBreaker(name, fallbackMethod) from Resilience4j declaratively protects a method with a named circuit.",
    "failureRateThreshold, waitDurationInOpenState, and slidingWindowSize are the three most critical config parameters.",
    "@Retry retries transient failures; combine with @CircuitBreaker to retry first, then open the circuit.",
    "@RateLimiter limits calls per time period; use it to protect downstream services from overload.",
    "Always provide a meaningful fallback that returns cached data, a default response, or a graceful degradation message."
  ],

  practiceQuestions: [
    mcq(
      "sba-circuit-breaker-q1",
      "Which Circuit Breaker state allows a limited number of probe calls to test whether the downstream service has recovered?",
      ["CLOSED", "OPEN", "HALF_OPEN", "DEGRADED"],
      "HALF_OPEN",
      "HALF_OPEN is the transitional state between OPEN and CLOSED. After waitDurationInOpenState expires, the circuit moves to HALF_OPEN and allows permittedNumberOfCallsInHalfOpenState probe calls through. If the probe calls succeed, the circuit returns to CLOSED. If they fail, it returns to OPEN and the wait period resets."
    ),
    coding(
      "sba-circuit-breaker-c1",
      "Write a Spring Boot @Service WeatherService that calls an external WeatherApiClient.getCurrentWeather(String city). Protect the call with @CircuitBreaker (name: weatherService, fallback returns a default WeatherData with status UNAVAILABLE). Add @Retry (3 attempts, 1s wait). Configure both in application.properties with: failure-rate-threshold=60, wait-duration-in-open-state=15s, sliding-window-size=8, max-attempts=3, wait-duration=1s.",
`public record WeatherData(String city, double tempCelsius, String status) {
    public static WeatherData unavailable(String city) {
        return new WeatherData(city, 0.0, "UNAVAILABLE");
    }
}

interface WeatherApiClient {
    WeatherData getCurrentWeather(String city);
}

// TODO: implement WeatherService with circuit breaker and retry
`,
`import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;

@Service
@Slf4j
public class WeatherService {

    private final WeatherApiClient weatherClient;

    WeatherService(WeatherApiClient weatherClient) {
        this.weatherClient = weatherClient;
    }

    @CircuitBreaker(name = "weatherService", fallbackMethod = "weatherFallback")
    @Retry(name = "weatherRetry", fallbackMethod = "weatherFallback")
    public WeatherData getCurrentWeather(String city) {
        log.info("Fetching weather for: {}", city);
        return weatherClient.getCurrentWeather(city);
    }

    private WeatherData weatherFallback(String city, Throwable ex) {
        log.warn("Weather service unavailable for city [{}]: {}", city, ex.getMessage());
        return WeatherData.unavailable(city);
    }
}

// application.properties
// resilience4j.circuitbreaker.instances.weatherService.failure-rate-threshold=60
// resilience4j.circuitbreaker.instances.weatherService.wait-duration-in-open-state=15s
// resilience4j.circuitbreaker.instances.weatherService.sliding-window-size=8
// resilience4j.circuitbreaker.instances.weatherService.minimum-number-of-calls=5

// resilience4j.retry.instances.weatherRetry.max-attempts=3
// resilience4j.retry.instances.weatherRetry.wait-duration=1s
// resilience4j.retry.instances.weatherRetry.retry-exceptions=java.io.IOException,java.util.concurrent.TimeoutException`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const SB_ADV_PART3B = {
  "spring-boot-advanced::sba-reactive::spring-webflux": TOPIC_SPRING_WEBFLUX,
  "spring-boot-advanced::sba-reactive::mono-flux": TOPIC_MONO_FLUX,
  "spring-boot-advanced::sba-design-patterns::singleton-dp": TOPIC_SINGLETON_DP,
  "spring-boot-advanced::sba-design-patterns::factory-dp": TOPIC_FACTORY_DP,
  "spring-boot-advanced::sba-design-patterns::builder-dp": TOPIC_BUILDER_DP,
  "spring-boot-advanced::sba-design-patterns::circuit-breaker": TOPIC_CIRCUIT_BREAKER,
};
