// topicsAdvancedJava_part6a.js — Advanced Java: RESTful Web Services
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─── 1. REST Architecture ────────────────────────────────────────────────────
const TOPIC_REST_ARCH = {
  id: "rest-arch",
  title: "REST Architecture",
  courseId: "java-advanced",
  section: "rest-ws",
  prev: "sb-database",
  next: "http-methods",
  introduction: "REST (Representational State Transfer) is an architectural style for distributed hypermedia systems. It defines a set of constraints that, when applied, produce a scalable, stateless, and uniform web service. Spring Boot makes building REST APIs straightforward with minimal configuration.",
  realWorldAnalogy: {
    title: "A Restaurant Menu",
    body: "A REST API is like a restaurant menu. The menu (API) lists available dishes (resources) by name (URI). You tell the waiter (HTTP) what you want. The kitchen (server) does not remember your previous orders — each request is self-contained (stateless). The same dish always appears on the same menu page (uniform interface).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "REST Constraints",
      explanation: "REST defines six constraints: client-server separation, statelessness, cacheability, uniform interface, layered system, and optional code-on-demand. Statelessness means each request must contain all information needed to process it — no session stored on the server.",
      code: `// REST constraint examples in HTTP headers
// Stateless — every request carries its own auth token
// GET /api/orders HTTP/1.1
// Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...

// Cacheable — server declares cache policy
// HTTP/1.1 200 OK
// Cache-Control: max-age=3600
// Content-Type: application/json`,
    },
    {
      step: 2,
      title: "Resources and URIs",
      explanation: "In REST, every piece of data is a resource identified by a URI. URIs should be nouns, not verbs, and should reflect a hierarchy. Collections are plural nouns; individual items include an identifier segment.",
      code: `// Good REST URI design
// GET  /api/users          — collection of users
// GET  /api/users/42       — single user with id 42
// GET  /api/users/42/orders — orders belonging to user 42

// Bad — verbs in URI (not RESTful)
// GET  /api/getUser?id=42
// POST /api/deleteOrder/5`,
    },
    {
      step: 3,
      title: "HTTP as Transport",
      explanation: "REST uses HTTP verbs to express intent on resources rather than encoding actions in the URL. HTTP status codes communicate the outcome of each operation, making the API self-describing.",
      code: `// HTTP verbs map to CRUD operations
// GET    /api/products      -> 200 OK  (list)
// POST   /api/products      -> 201 Created
// GET    /api/products/7    -> 200 OK  (single)
// PUT    /api/products/7    -> 200 OK  (full update)
// DELETE /api/products/7    -> 204 No Content

// Status code families:
// 2xx Success  3xx Redirect  4xx Client Error  5xx Server Error`,
    },
  ],
  keyTakeaways: [
    "REST is an architectural style, not a protocol — it uses HTTP as its transport.",
    "Statelessness means every request is self-contained with no server-side session.",
    "Resources are nouns identified by URIs; verbs belong to HTTP methods.",
    "The uniform interface constraint makes APIs predictable and easy to consume.",
    "Cacheability improves performance by allowing clients and proxies to store responses.",
    "Spring Boot auto-configures everything needed to build a REST API with minimal code.",
  ],
  practiceQuestions: [
    mcq(
      "rest-arch-q1",
      "Which REST constraint requires each request to contain all information needed to process it?",
      ["Cacheability", "Statelessness", "Layered system", "Code on demand"],
      "Statelessness",
      "Statelessness means the server stores no client session state between requests. Every request must carry its own context (e.g., auth token, parameters)."
    ),
    mcq(
      "rest-arch-q2",
      "Which of the following URI designs follows REST best practices?",
      ["/api/getUser/5", "/api/deleteProduct", "/api/users/5/orders", "/api/fetchOrders?userId=5"],
      "/api/users/5/orders",
      "RESTful URIs use nouns and represent resource hierarchies. /api/users/5/orders clearly represents orders belonging to user 5, with no verbs in the path."
    ),
    coding(
      "rest-arch-q3",
      "Create a Spring Boot REST controller class skeleton that exposes a '/api/products' base path. Add a GET endpoint that returns the string 'product list'.",
      `import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    // TODO: add a GET method that returns "product list"
}`,
      `import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @GetMapping
    public String getAllProducts() {
        return "product list";
    }
}`
    ),
  ],
};

// ─── 2. HTTP Methods ─────────────────────────────────────────────────────────
const TOPIC_HTTP_METHODS = {
  id: "http-methods",
  title: "HTTP Methods",
  courseId: "java-advanced",
  section: "rest-ws",
  prev: "rest-arch",
  next: "rest-api-dev",
  introduction: "HTTP defines a set of request methods that indicate the desired action on a resource. REST APIs map these verbs to CRUD operations. Understanding idempotency and safety is essential for designing predictable APIs.",
  realWorldAnalogy: {
    title: "Post Office Operations",
    body: "Think of HTTP methods as post office operations. GET is checking your mailbox (safe — nothing changes). PUT is replacing all contents of a mailbox (idempotent — same result every time). POST is sending a new letter (creates something new each time). DELETE is removing a letter. PATCH is adding a sticky note to an existing letter (partial change).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "GET, POST, and DELETE",
      explanation: "GET retrieves a resource without side effects — it is both safe and idempotent. POST creates a new resource; calling it twice creates two resources. DELETE removes a resource and is idempotent (deleting the same resource twice yields the same final state).",
      code: `@RestController
@RequestMapping("/api/items")
public class ItemController {

    @GetMapping("/{id}")
    public Item getItem(@PathVariable Long id) {
        return itemService.findById(id);
    }

    @PostMapping
    public ResponseEntity<Item> createItem(@RequestBody Item item) {
        Item saved = itemService.save(item);
        return ResponseEntity.status(201).body(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long id) {
        itemService.delete(id);
        return ResponseEntity.noContent().build();
    }
}`,
    },
    {
      step: 2,
      title: "PUT vs PATCH",
      explanation: "PUT replaces an entire resource — if you omit a field, it is cleared. PATCH applies a partial update, changing only the fields provided in the request body. Use PATCH when clients need to update a single field without knowing the full resource state.",
      code: `// PUT — full replacement (send all fields)
@PutMapping("/{id}")
public Item updateFull(@PathVariable Long id,
                       @RequestBody Item item) {
    item.setId(id);
    return itemService.save(item); // overwrites all fields
}

// PATCH — partial update
@PatchMapping("/{id}")
public Item updatePartial(@PathVariable Long id,
                          @RequestBody Map<String, Object> updates) {
    return itemService.applyPatch(id, updates);
}`,
    },
    {
      step: 3,
      title: "Idempotency and Safety",
      explanation: "A safe method has no side effects (GET, HEAD). An idempotent method produces the same server state no matter how many times it is called (GET, PUT, DELETE). POST is neither safe nor idempotent. These properties help design retry-safe clients.",
      code: `// Method properties summary
// Method  | Safe | Idempotent | Use case
// ---------|------|------------|-------------------
// GET      | Yes  |    Yes     | Read resource
// POST     | No   |    No      | Create resource
// PUT      | No   |    Yes     | Full update
// PATCH    | No   |    No*     | Partial update
// DELETE   | No   |    Yes     | Remove resource

// Retry logic: only retry idempotent methods automatically
if (method.isIdempotent()) {
    retryOnFailure(request);
}`,
    },
  ],
  keyTakeaways: [
    "GET is safe and idempotent — use it for all read operations.",
    "POST creates a new resource and is neither safe nor idempotent.",
    "PUT performs a full replacement; always send the complete resource representation.",
    "PATCH performs a partial update; send only the fields that need to change.",
    "DELETE is idempotent — deleting an already-deleted resource should return 404 or 204.",
    "Understanding idempotency helps design resilient clients that can safely retry requests.",
  ],
  practiceQuestions: [
    mcq(
      "http-methods-q1",
      "Which HTTP method is both safe AND idempotent?",
      ["POST", "PUT", "DELETE", "GET"],
      "GET",
      "GET is safe (no side effects) and idempotent (calling it multiple times returns the same result without changing server state). PUT is idempotent but not safe; POST is neither."
    ),
    mcq(
      "http-methods-q2",
      "You want to update only the email field of a user record without affecting other fields. Which method is most appropriate?",
      ["GET", "PUT", "PATCH", "DELETE"],
      "PATCH",
      "PATCH is designed for partial updates — you send only the fields you want to change. PUT would require sending the entire user object, risking accidental clearing of other fields."
    ),
    coding(
      "http-methods-q3",
      "Add a PUT endpoint to the controller that accepts a full Product object and returns the updated product with HTTP 200.",
      `@RestController
@RequestMapping("/api/products")
public class ProductController {
    // TODO: add PUT /{id} endpoint
}`,
      `@RestController
@RequestMapping("/api/products")
public class ProductController {

    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestBody Product product) {
        product.setId(id);
        Product updated = productService.save(product);
        return ResponseEntity.ok(updated);
    }
}`
    ),
  ],
};

// ─── 3. REST API Development ─────────────────────────────────────────────────
const TOPIC_REST_API_DEV = {
  id: "rest-api-dev",
  title: "REST API Development",
  courseId: "java-advanced",
  section: "rest-ws",
  prev: "http-methods",
  next: "json-xml",
  introduction: "Spring Boot simplifies REST API development with @RestController, auto-configured Jackson serialization, and ResponseEntity for fine-grained HTTP response control. A few annotations are all you need to expose a fully functional JSON API.",
  realWorldAnalogy: {
    title: "A Hotel Concierge",
    body: "Your @RestController is the concierge desk. Guests (HTTP clients) make requests, and the concierge routes them to the right department (service layer). The concierge speaks a standard language (JSON), and when responding, chooses the right envelope and status stamp (ResponseEntity) to match the situation — 'Here you go' (200), 'Created for you' (201), or 'Sorry, not found' (404).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@RestController and Method Mapping",
      explanation: "@RestController marks a class as a REST endpoint handler. It combines @Controller and @ResponseBody, so every return value is written directly to the HTTP response body. Method-level annotations like @GetMapping map HTTP verbs to Java methods.",
      code: `@RestController
@RequestMapping("/api/books")
public class BookController {

    @GetMapping
    public List<Book> listBooks() {
        return bookService.findAll(); // serialized to JSON
    }

    @PostMapping
    public Book addBook(@RequestBody Book book) {
        return bookService.save(book);
    }
}`,
    },
    {
      step: 2,
      title: "Returning JSON with Jackson",
      explanation: "Spring Boot auto-configures Jackson, so any Java object returned from a controller method is automatically serialized to JSON. POJO fields become JSON keys. No extra configuration is needed for basic use.",
      code: `// POJO — Jackson serializes this to JSON automatically
public class Book {
    private Long id;
    private String title;
    private String author;
    // getters and setters required for Jackson
}

// Response body for GET /api/books/1:
// {
//   "id": 1,
//   "title": "Clean Code",
//   "author": "Robert Martin"
// }`,
    },
    {
      step: 3,
      title: "ResponseEntity for Status Control",
      explanation: "ResponseEntity<T> lets you control the HTTP status code, headers, and body of a response. Use it when the default 200 OK is not appropriate — for example, returning 201 Created after a POST or 404 Not Found when a resource is missing.",
      code: `@GetMapping("/{id}")
public ResponseEntity<Book> getBook(@PathVariable Long id) {
    return bookService.findById(id)
        .map(ResponseEntity::ok)                    // 200 OK
        .orElse(ResponseEntity.notFound().build()); // 404
}

@PostMapping
public ResponseEntity<Book> createBook(@RequestBody Book book) {
    Book saved = bookService.save(book);
    return ResponseEntity.status(HttpStatus.CREATED).body(saved);
}`,
    },
  ],
  keyTakeaways: [
    "@RestController combines @Controller and @ResponseBody to write return values directly to the response.",
    "Spring Boot auto-configures Jackson, so POJOs are serialized to JSON with no extra setup.",
    "ResponseEntity gives full control over status code, headers, and body.",
    "Use 201 Created for successful POST, 204 No Content for DELETE, 404 for missing resources.",
    "@RequestBody deserializes the incoming JSON request body into a Java object.",
    "Separating the controller from the service layer keeps REST endpoints thin and testable.",
  ],
  practiceQuestions: [
    mcq(
      "rest-api-dev-q1",
      "What does @RestController add compared to @Controller alone?",
      [
        "It registers the class as a Spring bean",
        "It adds @ResponseBody, writing return values directly to the HTTP response",
        "It enables transaction management",
        "It configures Jackson serialization settings",
      ],
      "It adds @ResponseBody, writing return values directly to the HTTP response",
      "@RestController is a convenience annotation that combines @Controller and @ResponseBody. Without @ResponseBody, Spring would try to resolve a view template instead of writing the return value to the response body."
    ),
    mcq(
      "rest-api-dev-q2",
      "Which ResponseEntity expression returns HTTP 201 Created with a body?",
      [
        "ResponseEntity.ok(body)",
        "ResponseEntity.accepted()",
        "ResponseEntity.status(HttpStatus.CREATED).body(saved)",
        "ResponseEntity.noContent().build()",
      ],
      "ResponseEntity.status(HttpStatus.CREATED).body(saved)",
      "ResponseEntity.status(HttpStatus.CREATED).body(saved) sets the status to 201 and attaches the saved resource as the body. ResponseEntity.ok() always returns 200."
    ),
    coding(
      "rest-api-dev-q3",
      "Complete the controller method to return a 404 response when the product is not found, and 200 with the product when it is found.",
      `@GetMapping("/{id}")
public ResponseEntity<Product> getProduct(@PathVariable Long id) {
    // TODO: return 200 with product or 404 if not found
}`,
      `@GetMapping("/{id}")
public ResponseEntity<Product> getProduct(@PathVariable Long id) {
    return productService.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
}`
    ),
  ],
};

// ─── 4. JSON and XML ─────────────────────────────────────────────────────────
const TOPIC_JSON_XML = {
  id: "json-xml",
  title: "JSON and XML",
  courseId: "java-advanced",
  section: "rest-ws",
  prev: "rest-api-dev",
  next: "rest-controllers",
  introduction: "Spring Boot uses Jackson to handle JSON serialization out of the box. Jackson annotations give fine-grained control over how Java objects map to JSON. For APIs that must support both JSON and XML, Spring's content negotiation selects the right format based on the client's Accept header.",
  realWorldAnalogy: {
    title: "A Translator",
    body: "Jackson is like a translator sitting between your Java objects and the outside world. By default it translates Java field names directly to JSON keys. Annotations are instructions to the translator: @JsonProperty says 'use this name instead', @JsonIgnore says 'leave this word out entirely'. Content negotiation is like asking the translator to speak French or Spanish depending on who is listening.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Jackson ObjectMapper (Auto-Configured)",
      explanation: "Spring Boot auto-configures an ObjectMapper bean that handles JSON serialization for all REST controllers. It serializes Java objects to JSON on response and deserializes JSON to Java objects on request. You rarely need to interact with ObjectMapper directly.",
      code: `// Customize via application.properties:
// spring.jackson.serialization.indent-output=true
// spring.jackson.date-format=yyyy-MM-dd

// Or customize the bean:
@Bean
public Jackson2ObjectMapperBuilderCustomizer customizer() {
    return builder -> builder
        .featuresToEnable(SerializationFeature.INDENT_OUTPUT)
        .featuresToDisable(
            DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
}`,
    },
    {
      step: 2,
      title: "@JsonProperty and @JsonIgnore",
      explanation: "@JsonProperty maps a Java field to a different JSON key name. @JsonIgnore excludes a field from serialization entirely — useful for passwords or internal fields. These annotations work on both serialization (Java to JSON) and deserialization (JSON to Java).",
      code: `public class UserDTO {

    @JsonProperty("user_id")   // JSON key becomes "user_id"
    private Long id;

    @JsonProperty("full_name")
    private String name;

    @JsonIgnore                // never appears in JSON output
    private String password;

    // getters and setters
}
// Output: { "user_id": 1, "full_name": "Alice" }`,
    },
    {
      step: 3,
      title: "Content Negotiation (Accept Header)",
      explanation: "Content negotiation allows a single endpoint to serve both JSON and XML. The client sends an Accept: application/xml header to request XML. Spring selects the appropriate HttpMessageConverter. Add jackson-dataformat-xml to enable XML support alongside JSON.",
      code: `// pom.xml dependency for XML support:
// com.fasterxml.jackson.dataformat:jackson-dataformat-xml

@GetMapping(
    value    = "/product/{id}",
    produces = { "application/json", "application/xml" }
)
public Product getProduct(@PathVariable Long id) {
    return productService.findById(id).orElseThrow();
}
// Client: Accept: application/xml  -> gets XML response
// Client: Accept: application/json -> gets JSON response`,
    },
  ],
  keyTakeaways: [
    "Spring Boot auto-configures Jackson — no ObjectMapper setup needed for basic JSON APIs.",
    "@JsonProperty renames a field in the JSON output without changing the Java field name.",
    "@JsonIgnore excludes sensitive or internal fields from serialization.",
    "Content negotiation uses the client's Accept header to choose between JSON and XML.",
    "Add jackson-dataformat-xml to enable XML serialization alongside JSON.",
    "Customize Jackson globally via application.properties or a Jackson2ObjectMapperBuilderCustomizer bean.",
  ],
  practiceQuestions: [
    mcq(
      "json-xml-q1",
      "Which annotation completely excludes a field from JSON serialization and deserialization?",
      ["@JsonProperty", "@JsonIgnore", "@JsonSkip", "@Transient"],
      "@JsonIgnore",
      "@JsonIgnore tells Jackson to skip the annotated field entirely in both directions. @Transient is a JPA annotation that only affects database persistence, not JSON serialization."
    ),
    mcq(
      "json-xml-q2",
      "A client sends 'Accept: application/xml'. What must be true for the endpoint to return XML?",
      [
        "The controller must extend XmlController",
        "jackson-dataformat-xml must be on the classpath and the endpoint must list application/xml in produces",
        "You must manually configure an XmlMapper bean",
        "XML is always supported by default in Spring Boot",
      ],
      "jackson-dataformat-xml must be on the classpath and the endpoint must list application/xml in produces",
      "Spring's content negotiation requires the appropriate MessageConverter to be registered. Adding jackson-dataformat-xml registers an XML converter, and listing the media type in produces signals the endpoint supports it."
    ),
    coding(
      "json-xml-q3",
      "Create a DTO class OrderDTO with fields orderId (Long) and customerName (String). Map orderId to JSON key 'order_id' and exclude a field internalNotes from JSON output.",
      `public class OrderDTO {
    // TODO: add fields with Jackson annotations
}`,
      `import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

public class OrderDTO {

    @JsonProperty("order_id")
    private Long orderId;

    private String customerName;

    @JsonIgnore
    private String internalNotes;

    public Long getOrderId() { return orderId; }
    public void setOrderId(Long id) { this.orderId = id; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String n) { this.customerName = n; }
    public String getInternalNotes() { return internalNotes; }
    public void setInternalNotes(String n) { this.internalNotes = n; }
}`
    ),
  ],
};

// ─── 5. REST Controllers ─────────────────────────────────────────────────────
const TOPIC_REST_CONTROLLERS = {
  id: "rest-controllers",
  title: "REST Controllers",
  courseId: "java-advanced",
  section: "rest-ws",
  prev: "json-xml",
  next: "request-mapping",
  introduction: "A REST controller is the entry point for HTTP requests in a Spring Boot application. It delegates business logic to a service layer and maps Java return types to HTTP responses. Clean controllers are thin, focused on HTTP concerns, and easy to test.",
  realWorldAnalogy: {
    title: "A Receptionist",
    body: "A REST controller is like a receptionist. When a visitor (HTTP request) arrives, the receptionist does not do the actual work — they direct the visitor to the right department (service). The receptionist handles communication protocols (HTTP), while the department handles the business. The receptionist then packages the department's response into the proper format (JSON DTO) before sending it back.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@RestController = @Controller + @ResponseBody",
      explanation: "@RestController is a composed annotation. It registers the class as a Spring MVC controller and applies @ResponseBody to every method, so return values are written to the response body via HttpMessageConverter rather than resolved as view names.",
      code: `// These two declarations are equivalent:

// Option A — composed annotation (preferred)
@RestController
public class ProductController { }

// Option B — explicit combination
@Controller
@ResponseBody
public class ProductController { }

// Without @ResponseBody, Spring would try to find a
// view template named after the returned String.`,
    },
    {
      step: 2,
      title: "@GetMapping and @PostMapping",
      explanation: "Method-level mapping annotations bind HTTP verbs to handler methods. @GetMapping handles GET, @PostMapping handles POST, etc. They are shorthand for @RequestMapping(method = RequestMethod.GET) and accept the same path and produces/consumes attributes.",
      code: `@RestController
@RequestMapping("/api/products")
public class ProductController {

    @GetMapping                   // GET /api/products
    public List<ProductDTO> list() {
        return service.findAll();
    }

    @PostMapping                  // POST /api/products
    public ResponseEntity<ProductDTO> create(
            @RequestBody ProductDTO dto) {
        return ResponseEntity.status(201).body(service.create(dto));
    }
}`,
    },
    {
      step: 3,
      title: "Injecting Services and Returning DTOs",
      explanation: "Controllers should depend on service interfaces, injected via constructor injection. Returning DTOs (Data Transfer Objects) instead of entities decouples the API contract from the database model and prevents accidental exposure of internal fields.",
      code: `@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/{id}")
    public OrderDTO getOrder(@PathVariable Long id) {
        return orderService.findById(id)
            .map(OrderDTO::fromEntity)
            .orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND));
    }
}`,
    },
  ],
  keyTakeaways: [
    "@RestController is shorthand for @Controller + @ResponseBody on every method.",
    "Method-level annotations (@GetMapping, @PostMapping) bind HTTP verbs to Java methods.",
    "Constructor injection is preferred over field injection for testability and clarity.",
    "Return DTOs, not JPA entities, to decouple your API contract from your database model.",
    "Controllers should be thin — delegate all business logic to the service layer.",
    "Use ResponseStatusException to throw HTTP errors from deep within the call stack.",
  ],
  practiceQuestions: [
    mcq(
      "rest-controllers-q1",
      "What is the effect of @ResponseBody on a controller method?",
      [
        "It marks the method as transactional",
        "The return value is written directly to the HTTP response body via a message converter",
        "It binds the HTTP request body to a method parameter",
        "It enables CORS on the endpoint",
      ],
      "The return value is written directly to the HTTP response body via a message converter",
      "@ResponseBody tells Spring MVC to skip view resolution and pass the return value to an HttpMessageConverter (e.g., Jackson) which serializes it to JSON/XML in the response body."
    ),
    mcq(
      "rest-controllers-q2",
      "Why is it recommended to return DTOs rather than JPA entities from REST controllers?",
      [
        "DTOs are faster to serialize than entities",
        "Entities cannot be returned from @RestController methods",
        "DTOs decouple the API contract from the database model and prevent exposing sensitive data",
        "Spring Boot only supports DTO serialization",
      ],
      "DTOs decouple the API contract from the database model and prevent exposing sensitive data",
      "Returning entities directly can expose sensitive fields, create circular reference issues with lazy-loaded associations, and tightly couple your API to the database schema. DTOs give you full control over the API shape."
    ),
    coding(
      "rest-controllers-q3",
      "Create a simple REST controller for a Note resource with a GET all endpoint that delegates to a NoteService injected via constructor.",
      `// NoteService already exists with: List<Note> findAll();
@RestController
@RequestMapping("/api/notes")
public class NoteController {
    // TODO: inject NoteService and add GET all endpoint
}`,
      `@RestController
@RequestMapping("/api/notes")
public class NoteController {

    private final NoteService noteService;

    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    @GetMapping
    public List<Note> getAllNotes() {
        return noteService.findAll();
    }
}`
    ),
  ],
};

// ─── 6. Request Mapping ──────────────────────────────────────────────────────
const TOPIC_REQUEST_MAPPING = {
  id: "request-mapping",
  title: "Request Mapping",
  courseId: "java-advanced",
  section: "rest-ws",
  prev: "rest-controllers",
  next: "path-variables",
  introduction: "@RequestMapping is the foundation of Spring MVC routing. At the class level it defines a base path; at the method level it narrows to a specific verb and sub-path. The produces and consumes attributes add media-type constraints, and headers can match specific request headers.",
  realWorldAnalogy: {
    title: "A Building Directory",
    body: "Think of @RequestMapping as a building directory. The class-level annotation is the floor number — it tells you which department you are on (/api/employees). The method-level annotation is the specific office — GET is the reading room, POST is the submission window. The 'produces' attribute is like a sign saying 'English-only service here' — only clients who speak that language (Accept header) are served.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Class-Level @RequestMapping",
      explanation: "Placing @RequestMapping on a class defines a base URI prefix shared by all handler methods in that class. This avoids repeating the common path segment in every method annotation and makes refactoring the base path a single-line change.",
      code: `@RestController
@RequestMapping("/api/employees")  // base path for all methods
public class EmployeeController {

    @GetMapping               // GET  /api/employees
    public List<Employee> list() { return service.findAll(); }

    @GetMapping("/{id}")      // GET  /api/employees/{id}
    public Employee get(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping              // POST /api/employees
    public Employee create(@RequestBody Employee e) {
        return service.save(e);
    }
}`,
    },
    {
      step: 2,
      title: "produces and consumes Attributes",
      explanation: "produces restricts an endpoint to only respond when the client's Accept header matches. consumes restricts it to only accept requests whose Content-Type matches. Both accept multiple media types.",
      code: `@PostMapping(
    value    = "/upload",
    consumes = "application/json",   // only accept JSON body
    produces = "application/json"    // only respond with JSON
)
public ResponseEntity<Item> upload(@RequestBody Item item) {
    return ResponseEntity.ok(itemService.save(item));
}

// Endpoint that responds to both JSON and XML:
@GetMapping(produces = { "application/json", "application/xml" })
public List<Item> listItems() { return itemService.findAll(); }`,
    },
    {
      step: 3,
      title: "Header Matching",
      explanation: "The headers attribute in @RequestMapping (or @GetMapping etc.) routes requests only when specific HTTP headers are present or have particular values. This is useful for API versioning via custom headers.",
      code: `// Version your API using custom request headers
@GetMapping(value = "/products", headers = "X-API-Version=1")
public List<ProductV1DTO> getProductsV1() {
    return service.findAllV1();
}

@GetMapping(value = "/products", headers = "X-API-Version=2")
public List<ProductV2DTO> getProductsV2() {
    return service.findAllV2();
}
// curl -H "X-API-Version: 2" http://localhost:8080/api/products`,
    },
  ],
  keyTakeaways: [
    "Class-level @RequestMapping sets a base URI prefix shared by all methods in the class.",
    "Method-level annotations (@GetMapping etc.) combine the base path with a sub-path.",
    "produces restricts the response media type based on the client's Accept header.",
    "consumes restricts which requests are handled based on the Content-Type header.",
    "The headers attribute enables header-based routing, useful for API versioning strategies.",
    "@RequestMapping supports Ant-style path patterns such as /users/* and /users/**.",
  ],
  practiceQuestions: [
    mcq(
      "request-mapping-q1",
      "What does the consumes attribute in @PostMapping do?",
      [
        "Sets the response Content-Type header",
        "Restricts the endpoint to only handle requests with a matching Content-Type",
        "Enables gzip compression of the response",
        "Maps the request body to a method parameter",
      ],
      "Restricts the endpoint to only handle requests with a matching Content-Type",
      "The consumes attribute filters incoming requests by Content-Type. If the request Content-Type does not match, Spring returns 415 Unsupported Media Type."
    ),
    mcq(
      "request-mapping-q2",
      "A class has @RequestMapping('/api/v1') and a method has @GetMapping('/users'). What is the full path?",
      ["/users", "/api/v1", "/api/v1/users", "/api/v1+/users"],
      "/api/v1/users",
      "Spring concatenates the class-level and method-level paths. The class prefix /api/v1 combined with the method path /users produces /api/v1/users."
    ),
    coding(
      "request-mapping-q3",
      "Add a POST endpoint to the controller that only accepts 'application/json' Content-Type and only produces 'application/json' responses.",
      `@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    // TODO: add POST endpoint with consumes and produces constraints
}`,
      `@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @PostMapping(
        consumes = "application/json",
        produces = "application/json"
    )
    public ResponseEntity<Task> createTask(@RequestBody Task task) {
        Task saved = taskService.save(task);
        return ResponseEntity.status(201).body(saved);
    }
}`
    ),
  ],
};

// ─── 7. Path Variables ───────────────────────────────────────────────────────
const TOPIC_PATH_VARIABLES = {
  id: "path-variables",
  title: "Path Variables",
  courseId: "java-advanced",
  section: "rest-ws",
  prev: "request-mapping",
  next: "query-params",
  introduction: "Path variables are dynamic segments embedded in a URI template. Spring extracts them and binds them to method parameters using @PathVariable. They are ideal for identifying a specific resource within a collection.",
  realWorldAnalogy: {
    title: "A Street Address",
    body: "A URI template like /streets/{city}/{number} is like a street address format. The template is the pattern; the path variable is the specific value you fill in. Asking for /streets/London/42 fills in city=London and number=42. Spring reads the URL the way a postal worker reads an address — extracting each labelled segment automatically.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@PathVariable Annotation",
      explanation: "@PathVariable binds a URI template variable to a method parameter. The variable name in the URI template (curly braces) must match the parameter name, or you can specify it explicitly in the annotation. Spring handles type conversion automatically.",
      code: `@RestController
@RequestMapping("/api/users")
public class UserController {

    // URI: /api/users/42
    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return userService.findById(id);
    }

    // Explicit name mapping when param name differs
    @DeleteMapping("/{userId}")
    public ResponseEntity<Void> deleteUser(
            @PathVariable("userId") Long id) {
        userService.delete(id);
        return ResponseEntity.noContent().build();
    }
}`,
    },
    {
      step: 2,
      title: "Multiple Path Variables",
      explanation: "A URI template can contain multiple variable segments. Each is bound to its own method parameter via @PathVariable. The order of parameters in the method does not matter — Spring matches by name.",
      code: `// URI: /api/departments/engineering/employees/7
@GetMapping("/{dept}/employees/{empId}")
public Employee getDeptEmployee(
        @PathVariable String dept,
        @PathVariable Long empId) {
    return employeeService.findByDeptAndId(dept, empId);
}

// URI: /api/orders/2024/03
@GetMapping("/orders/{year}/{month}")
public List<Order> getOrdersByMonth(
        @PathVariable int year,
        @PathVariable int month) {
    return orderService.findByMonth(year, month);
}`,
    },
    {
      step: 3,
      title: "Type Conversion",
      explanation: "Spring automatically converts path variable strings to the target parameter type using registered Converter implementations. Common types like Long, int, UUID, and LocalDate work out of the box. For custom types, register a Converter<String, YourType> bean.",
      code: `// Spring converts String to Long automatically
@GetMapping("/{id}")
public Product getProduct(@PathVariable Long id) { ... }

// Spring converts String to UUID
@GetMapping("/{uuid}")
public Order getOrder(@PathVariable UUID uuid) { ... }

// Custom type: register a Converter bean
@Component
public class StringToStatusConverter
        implements Converter<String, OrderStatus> {
    public OrderStatus convert(String source) {
        return OrderStatus.valueOf(source.toUpperCase());
    }
}`,
    },
  ],
  keyTakeaways: [
    "@PathVariable binds a URI template segment to a method parameter by matching names.",
    "Use explicit @PathVariable(\"name\") when the parameter name differs from the URI variable.",
    "Multiple path variables in one URI are each bound to their own @PathVariable parameter.",
    "Spring auto-converts path variable strings to Long, int, UUID, and other common types.",
    "Path variables identify a specific resource — use them for resource identity in the URI.",
    "Register a Converter<String, T> bean to support custom type conversion from path variables.",
  ],
  practiceQuestions: [
    mcq(
      "path-variables-q1",
      "Given the mapping @GetMapping('/{category}/{id}'), how do you bind both variables?",
      [
        "@PathVariable String category, @PathVariable Long id",
        "@PathParam String category, @PathParam Long id",
        "@RequestParam String category, @RequestParam Long id",
        "@QueryVariable String category, @QueryVariable Long id",
      ],
      "@PathVariable String category, @PathVariable Long id",
      "@PathVariable is the correct annotation for URI template variables. Each variable in the path template is bound to a separate parameter annotated with @PathVariable."
    ),
    mcq(
      "path-variables-q2",
      "What happens if a path variable cannot be converted to the declared parameter type (e.g., /users/abc where id is Long)?",
      [
        "Spring returns null for the parameter",
        "Spring throws MethodArgumentTypeMismatchException, resulting in a 400 Bad Request",
        "Spring ignores the request",
        "Spring returns 500 Internal Server Error",
      ],
      "Spring throws MethodArgumentTypeMismatchException, resulting in a 400 Bad Request",
      "When the path variable string cannot be converted to the target type, Spring throws MethodArgumentTypeMismatchException. A default exception handler maps this to HTTP 400 Bad Request."
    ),
    coding(
      "path-variables-q3",
      "Write a GET endpoint that retrieves a review by its department name and review ID from the URI /api/{department}/reviews/{reviewId}.",
      `@RestController
@RequestMapping("/api")
public class ReviewController {
    // TODO: map GET /{department}/reviews/{reviewId}
}`,
      `@RestController
@RequestMapping("/api")
public class ReviewController {

    @GetMapping("/{department}/reviews/{reviewId}")
    public ResponseEntity<Review> getReview(
            @PathVariable String department,
            @PathVariable Long reviewId) {
        return reviewService.find(department, reviewId)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}`
    ),
  ],
};

// ─── 8. Query Parameters ─────────────────────────────────────────────────────
const TOPIC_QUERY_PARAMS = {
  id: "query-params",
  title: "Query Parameters",
  courseId: "java-advanced",
  section: "rest-ws",
  prev: "path-variables",
  next: "api-testing",
  introduction: "Query parameters appear after the ? in a URL and are used for filtering, sorting, and pagination rather than resource identification. Spring binds them to method parameters with @RequestParam, supporting optional parameters and default values.",
  realWorldAnalogy: {
    title: "A Search Filter Panel",
    body: "Imagine an online shop's search page. The base URL is the store (/api/products). The search filters — category, price range, sort order — are the query parameters. You do not navigate to a different store to filter; you stay on the same page and add refinement criteria. @RequestParam extracts each filter value from the URL's query string.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "@RequestParam Basics",
      explanation: "@RequestParam binds a query string parameter to a method parameter. The URL ?name=Alice is bound to the name parameter. By default the parameter is required; Spring returns 400 if it is absent.",
      code: `// GET /api/users?name=Alice
@GetMapping("/users")
public List<User> searchUsers(@RequestParam String name) {
    return userService.findByName(name);
}

// GET /api/products?category=books&sort=price
@GetMapping("/products")
public List<Product> filterProducts(
        @RequestParam String category,
        @RequestParam String sort) {
    return productService.filter(category, sort);
}`,
    },
    {
      step: 2,
      title: "required and defaultValue",
      explanation: "Set required = false to make a query parameter optional; Spring passes null if it is absent. Provide defaultValue to supply a fallback value when the parameter is missing — this also implicitly makes the parameter optional.",
      code: `// Optional parameter — null if not provided
@GetMapping("/search")
public List<Item> search(
        @RequestParam(required = false) String keyword) {
    if (keyword == null) return itemService.findAll();
    return itemService.findByKeyword(keyword);
}

// Default values for pagination
@GetMapping("/products")
public List<Product> list(
        @RequestParam(defaultValue = "0")  int page,
        @RequestParam(defaultValue = "20") int size) {
    return productService.findAll(page, size);
}`,
    },
    {
      step: 3,
      title: "Path Variables vs Query Parameters",
      explanation: "Use path variables to identify a specific resource (/users/42). Use query parameters for filtering, searching, sorting, or pagination (/users?role=admin&page=2). A good rule: if removing the value makes the URI meaningless, it belongs in the path; if it refines a collection, it belongs in the query string.",
      code: `// Path variable — identifies a unique resource
// GET /api/orders/1001          (order #1001 specifically)

// Query params — filter a collection
// GET /api/orders?status=shipped&page=0&size=10

// Combined — resource identity + filter
// GET /api/users/42/orders?status=pending
// -> pending orders belonging to user 42`,
    },
  ],
  keyTakeaways: [
    "@RequestParam binds a URL query string parameter to a method parameter.",
    "By default query parameters are required; Spring returns 400 if a required param is absent.",
    "Use required=false to make a parameter optional; use defaultValue to provide a fallback.",
    "Query parameters are best for filtering, sorting, searching, and pagination.",
    "Path variables identify a resource; query parameters refine or filter a collection.",
    "Multiple query params can be bound to a Map<String,String> for flexible handling.",
  ],
  practiceQuestions: [
    mcq(
      "query-params-q1",
      "What HTTP status does Spring return if a required @RequestParam is missing from the request?",
      ["200 OK", "404 Not Found", "400 Bad Request", "500 Internal Server Error"],
      "400 Bad Request",
      "When a required @RequestParam is absent, Spring throws MissingServletRequestParameterException which is mapped to HTTP 400 Bad Request, indicating the client sent an invalid request."
    ),
    mcq(
      "query-params-q2",
      "Which annotation attribute makes a query parameter optional and provides a fallback value?",
      [
        "required = false",
        "defaultValue = \"0\"",
        "optional = true",
        "nullable = true",
      ],
      "defaultValue = \"0\"",
      "Setting defaultValue implicitly makes the parameter optional and provides a value to use when the parameter is absent. Using required=false alone still passes null when the parameter is missing."
    ),
    coding(
      "query-params-q3",
      "Write a GET endpoint /api/books that accepts optional query params 'author' and 'genre', defaulting to empty strings, and returns a list of books.",
      `@RestController
@RequestMapping("/api/books")
public class BookController {
    // TODO: GET with optional author and genre query params
}`,
      `@RestController
@RequestMapping("/api/books")
public class BookController {

    @GetMapping
    public List<Book> getBooks(
            @RequestParam(defaultValue = "") String author,
            @RequestParam(defaultValue = "") String genre) {
        return bookService.search(author, genre);
    }
}`
    ),
  ],
};

// ─── 9. API Testing ──────────────────────────────────────────────────────────
const TOPIC_API_TESTING = {
  id: "api-testing",
  title: "API Testing",
  courseId: "java-advanced",
  section: "rest-ws",
  prev: "query-params",
  next: "ms-intro",
  introduction: "Testing REST APIs happens at multiple levels: manual exploration with Postman, unit tests of controllers with MockMvc, and integration tests with TestRestTemplate. Each approach validates a different layer of the stack and catches different categories of bugs.",
  realWorldAnalogy: {
    title: "Quality Control in a Factory",
    body: "Postman is like a quality inspector manually checking individual products — quick and flexible. MockMvc is an automated machine that tests each component on the assembly line in isolation (the controller) without running the full factory. TestRestTemplate starts the entire factory and tests finished products end-to-end, catching issues that only appear when all parts run together.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Postman for Manual Testing",
      explanation: "Postman is a GUI tool for manually sending HTTP requests to your API. You can set headers, body, and query parameters, then inspect the response status, body, and timing. It is ideal for exploratory testing and quickly verifying endpoints during development.",
      code: `// Postman is a GUI tool — no code required.
// Typical workflow:
//
// 1. Method: POST
// 2. URL: http://localhost:8080/api/products
// 3. Header: Content-Type: application/json
// 4. Body (raw JSON):
//    { "name": "Laptop", "price": 999.99 }
// 5. Send -> verify 201 Created + response body
//
// Collections: save and group requests for reuse.
// Environments: store base URLs and tokens as variables.`,
    },
    {
      step: 2,
      title: "MockMvc for Unit Testing Controllers",
      explanation: "@WebMvcTest loads only the web layer (controller, filters, converters) without starting a full server or database. MockMvc performs requests in-process and asserts on the response. Mock the service layer with @MockBean to isolate controller logic.",
      code: `@WebMvcTest(ProductController.class)
class ProductControllerTest {

    @Autowired MockMvc mockMvc;
    @MockBean  ProductService productService;

    @Test
    void getProduct_returnsJson() throws Exception {
        given(productService.findById(1L))
            .willReturn(Optional.of(new Product(1L, "Laptop")));

        mockMvc.perform(get("/api/products/1"))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$.name").value("Laptop"));
    }
}`,
    },
    {
      step: 3,
      title: "TestRestTemplate for Integration Tests",
      explanation: "@SpringBootTest(webEnvironment = RANDOM_PORT) starts the full application on a random port. TestRestTemplate is a test-friendly HTTP client that makes real HTTP calls to the running server, validating the entire stack from controller to database.",
      code: `@SpringBootTest(
    webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class ProductIntegrationTest {

    @Autowired TestRestTemplate restTemplate;

    @Test
    void createProduct_returns201() {
        Product product = new Product(null, "Keyboard", 49.99);

        ResponseEntity<Product> response = restTemplate
            .postForEntity("/api/products", product, Product.class);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertNotNull(response.getBody().getId());
    }
}`,
    },
  ],
  keyTakeaways: [
    "Postman is ideal for manual, exploratory API testing during development — no code needed.",
    "@WebMvcTest loads only the web layer, making controller unit tests fast and focused.",
    "@MockBean replaces real service beans with mocks so tests do not need a database.",
    "MockMvc lets you assert on HTTP status codes, response headers, and JSON body content.",
    "@SpringBootTest with RANDOM_PORT starts the full application for end-to-end integration tests.",
    "TestRestTemplate is a test-friendly HTTP client for integration tests against a running server.",
  ],
  practiceQuestions: [
    mcq(
      "api-testing-q1",
      "Which annotation loads only the web layer (controllers, filters) without a full application context?",
      ["@SpringBootTest", "@WebMvcTest", "@DataJpaTest", "@ContextConfiguration"],
      "@WebMvcTest",
      "@WebMvcTest loads only Spring MVC components (controllers, filters, converters) and auto-configures MockMvc. It does not load service or repository beans, making it fast and focused on controller logic."
    ),
    mcq(
      "api-testing-q2",
      "What is the purpose of @MockBean in a @WebMvcTest?",
      [
        "It starts a real database for the test",
        "It creates a Mockito mock and adds it to the Spring application context, replacing any existing bean",
        "It enables HTTP request logging",
        "It configures TestRestTemplate",
      ],
      "It creates a Mockito mock and adds it to the Spring application context, replacing any existing bean",
      "@MockBean creates a Mockito mock and registers it as a Spring bean. In @WebMvcTest, it replaces the real service bean so the controller can be tested in isolation without triggering real business logic or database access."
    ),
    coding(
      "api-testing-q3",
      "Write a MockMvc test that verifies GET /api/orders returns HTTP 200 and a JSON array with 2 elements.",
      `@WebMvcTest(OrderController.class)
class OrderControllerTest {
    @Autowired MockMvc mockMvc;
    @MockBean  OrderService orderService;

    // TODO: write test for GET /api/orders
}`,
      `@WebMvcTest(OrderController.class)
class OrderControllerTest {

    @Autowired MockMvc mockMvc;
    @MockBean  OrderService orderService;

    @Test
    void listOrders_returns200AndArray() throws Exception {
        given(orderService.findAll())
            .willReturn(List.of(
                new Order(1L, "shipped"),
                new Order(2L, "pending")));

        mockMvc.perform(get("/api/orders")
                   .accept(MediaType.APPLICATION_JSON))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$").isArray())
               .andExpect(jsonPath("$.length()").value(2));
    }
}`
    ),
  ],
};

// ─── Export ───────────────────────────────────────────────────────────────────
export const ADV_JAVA_PART6A = {
  "java-advanced::rest-ws::rest-arch":        TOPIC_REST_ARCH,
  "java-advanced::rest-ws::http-methods":     TOPIC_HTTP_METHODS,
  "java-advanced::rest-ws::rest-api-dev":     TOPIC_REST_API_DEV,
  "java-advanced::rest-ws::json-xml":         TOPIC_JSON_XML,
  "java-advanced::rest-ws::rest-controllers": TOPIC_REST_CONTROLLERS,
  "java-advanced::rest-ws::request-mapping":  TOPIC_REQUEST_MAPPING,
  "java-advanced::rest-ws::path-variables":   TOPIC_PATH_VARIABLES,
  "java-advanced::rest-ws::query-params":     TOPIC_QUERY_PARAMS,
  "java-advanced::rest-ws::api-testing":      TOPIC_API_TESTING,
};
