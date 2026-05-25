// topicsSpringBootCore_part2b.js — Spring Boot Core: Sections 8–10
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// SECTION 8 — sbc-testing
// ─────────────────────────────────────────────

// 1. JUnit 5
// ─────────────────────────────────────────────
const TOPIC_JUNIT5 = {
  id: "junit5",
  title: "JUnit 5",
  courseId: "spring-boot-core",
  section: "sbc-testing",
  prev: "env-config",
  next: "mockito",

  introduction:
    "JUnit 5 (Jupiter) is the standard testing framework for Java and the default in Spring Boot's test starter. " +
    "It replaces the monolithic JUnit 4 runner model with a modular architecture: JUnit Platform (launcher), JUnit Jupiter (new programming model), and JUnit Vintage (backward-compat layer). " +
    "Key new features include @ParameterizedTest for data-driven tests, @TestMethodOrder, @Nested for hierarchical tests, @ExtendWith for extension injection, and improved exception-testing via assertThrows. " +
    "Spring Boot's spring-boot-starter-test pulls in JUnit 5, AssertJ, Mockito, and Hamcrest so you get a full testing toolkit out of the box.",

  realWorldAnalogy: {
    title: "Quality-Control Checkpoints on an Assembly Line",
    body:
      "Think of your application as a product moving along an assembly line. " +
      "JUnit 5 is the quality-control department: @BeforeEach sets up the inspection bench before each product arrives, @AfterEach clears it afterward, @Test is a single inspection checkpoint, and @ParameterizedTest is running the same inspection with different batches of components. " +
      "assertThrows is the safety inspector who deliberately triggers a fault condition to confirm the alarm fires correctly. " +
      "Just as QC runs independently of production, tests run in an isolated context so one failing check does not corrupt others."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Basic Test Lifecycle: @Test, @BeforeEach, @AfterEach",
      explanation:
        "@Test marks a method as a test case. @BeforeEach runs before every test method (equivalent to JUnit 4's @Before); use it to initialise shared state. " +
        "@AfterEach runs after every test (like @After); use it to release resources. " +
        "JUnit 5 creates a new test-class instance before each method by default, so fields are reset automatically — @BeforeEach is for setup logic that requires method calls.",
      code:
`import org.junit.jupiter.api.*;
import static org.assertj.core.api.Assertions.*;

class OrderServiceTest {

    OrderService orderService;

    @BeforeEach
    void setUp() {
        // Fresh instance before every test
        orderService = new OrderService(new InMemoryOrderRepository());
    }

    @AfterEach
    void tearDown() {
        // Clean up resources (e.g., close DB connections)
        orderService = null;
    }

    @Test
    @DisplayName("placing an order reduces stock by the ordered quantity")
    void placeOrder_reducesStock() {
        orderService.addStock("SKU-001", 10);
        orderService.placeOrder("SKU-001", 3);

        int remaining = orderService.getStock("SKU-001");
        assertThat(remaining).isEqualTo(7);          // AssertJ fluent assertion
    }

    @Test
    void placeOrder_throwsWhenInsufficientStock() {
        orderService.addStock("SKU-001", 2);

        // assertThrows verifies the expected exception is thrown
        assertThrows(InsufficientStockException.class,
            () -> orderService.placeOrder("SKU-001", 5));
    }
}`
    },
    {
      step: 2,
      title: "Data-Driven Tests with @ParameterizedTest",
      explanation:
        "@ParameterizedTest lets you run the same test logic with different inputs, removing copy-paste test duplication. " +
        "Common argument sources are @ValueSource (a single array of primitives or strings), @CsvSource (inline CSV rows), @MethodSource (a factory method returning a Stream), and @EnumSource. " +
        "Each invocation is reported individually, so failures pinpoint the exact input that broke.",
      code:
`import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.*;
import static org.assertj.core.api.Assertions.*;

class PasswordValidatorTest {

    PasswordValidator validator = new PasswordValidator();

    // Single value source — runs test 3 times
    @ParameterizedTest
    @ValueSource(strings = { "short", "no-digit", "NOUPPER1" })
    void weakPasswords_areRejected(String password) {
        assertThat(validator.isValid(password)).isFalse();
    }

    // CSV source — multiple parameters per row
    @ParameterizedTest
    @CsvSource({
        "GoodPass1!,  true",
        "bad,         false",
        "NoSpecial1,  false"
    })
    void passwordValidation(String password, boolean expected) {
        assertThat(validator.isValid(password)).isEqualTo(expected);
    }

    // Method source — complex objects
    @ParameterizedTest
    @MethodSource("provideOrders")
    void orderTotal_isCalculatedCorrectly(Order order, double expectedTotal) {
        assertThat(order.total()).isEqualTo(expectedTotal);
    }

    static Stream<Arguments> provideOrders() {
        return Stream.of(
            Arguments.of(new Order(List.of(new Item(10.0), new Item(5.0))), 15.0),
            Arguments.of(new Order(List.of(new Item(100.0))), 100.0)
        );
    }
}`
    },
    {
      step: 3,
      title: "AssertJ Fluent Assertions and assertThrows",
      explanation:
        "AssertJ's assertThat() provides a fluent, readable assertion DSL that produces descriptive failure messages. " +
        "JUnit 5's assertThrows(ExceptionType.class, executable) captures the thrown exception so you can also assert on its message or cause. " +
        "Combining both gives you expressive, self-documenting tests.",
      code:
`import static org.assertj.core.api.Assertions.*;
import static org.junit.jupiter.api.Assertions.*;

class UserServiceTest {

    UserService service = new UserService();

    @Test
    void registeredUser_hasExpectedFields() {
        User user = service.register("alice@example.com", "Alice");

        // Fluent AssertJ chain
        assertThat(user)
            .isNotNull()
            .extracting(User::getEmail, User::getName)
            .containsExactly("alice@example.com", "Alice");

        assertThat(user.getId()).isPositive();
        assertThat(user.getCreatedAt()).isBeforeOrEqualTo(LocalDateTime.now());
    }

    @Test
    void register_throwsDuplicateEmailException() {
        service.register("alice@example.com", "Alice");

        // assertThrows returns the exception for further assertions
        DuplicateEmailException ex = assertThrows(
            DuplicateEmailException.class,
            () -> service.register("alice@example.com", "Another Alice")
        );

        assertThat(ex.getMessage())
            .contains("alice@example.com")
            .contains("already registered");
    }

    @Test
    void userList_containsRegisteredUsers() {
        service.register("a@test.com", "A");
        service.register("b@test.com", "B");

        assertThat(service.findAll())
            .hasSize(2)
            .extracting(User::getEmail)
            .containsExactlyInAnyOrder("a@test.com", "b@test.com");
    }
}`
    }
  ],

  keyTakeaways: [
    "JUnit 5 is modular: Platform (launcher), Jupiter (new API), Vintage (JUnit 4 compat).",
    "@BeforeEach / @AfterEach replace JUnit 4's @Before / @After and run around every test method.",
    "@ParameterizedTest with @ValueSource, @CsvSource, or @MethodSource eliminates test duplication.",
    "assertThrows(ExceptionType.class, executable) returns the thrown exception for further inspection.",
    "AssertJ's assertThat() produces fluent, readable assertions with descriptive failure messages.",
    "Spring Boot's spring-boot-starter-test brings JUnit 5, AssertJ, Mockito, and Hamcrest together."
  ],

  practiceQuestions: [
    mcq(
      "sbc-junit5-q1",
      "Which JUnit 5 annotation runs a test method with multiple sets of input data?",
      ["@RepeatedTest", "@ParameterizedTest", "@TestFactory", "@DynamicTest"],
      "@ParameterizedTest",
      "@ParameterizedTest combined with an argument source like @ValueSource, @CsvSource, or @MethodSource runs the same test body once per provided input set, each reported as a distinct invocation."
    ),
    coding(
      "sbc-junit5-c1",
      "Write a JUnit 5 test class for a simple `Calculator` class. Include: (1) a @BeforeEach that creates a fresh Calculator instance, (2) a @ParameterizedTest with @CsvSource that checks add(a, b) == expected for at least three rows, and (3) a test that uses assertThrows to verify divideByZero throws ArithmeticException.",
`class Calculator {
    public int add(int a, int b) { return a + b; }
    public int divide(int a, int b) {
        if (b == 0) throw new ArithmeticException("Division by zero");
        return a / b;
    }
}

// TODO: write CalculatorTest
`,
`import org.junit.jupiter.api.*;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.assertj.core.api.Assertions.*;
import static org.junit.jupiter.api.Assertions.*;

class CalculatorTest {

    Calculator calc;

    @BeforeEach
    void setUp() {
        calc = new Calculator();
    }

    @ParameterizedTest
    @CsvSource({ "1,2,3", "0,0,0", "-1,1,0", "100,200,300" })
    void add_returnsCorrectSum(int a, int b, int expected) {
        assertThat(calc.add(a, b)).isEqualTo(expected);
    }

    @Test
    void divide_byZero_throwsArithmeticException() {
        ArithmeticException ex = assertThrows(ArithmeticException.class,
            () -> calc.divide(10, 0));
        assertThat(ex.getMessage()).contains("zero");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Mockito
// ─────────────────────────────────────────────
const TOPIC_MOCKITO = {
  id: "mockito",
  title: "Mockito",
  courseId: "spring-boot-core",
  section: "sbc-testing",
  prev: "junit5",
  next: "integration-testing",

  introduction:
    "Mockito is the most widely used mocking framework for Java. It lets you replace real dependencies with lightweight 'mock' objects that you control — specifying what they return and verifying how they were called. " +
    "In a Spring Boot context you use @Mock with @InjectMocks for pure unit tests (no Spring context), and @MockBean to replace a Spring-managed bean inside a slice test (like @WebMvcTest). " +
    "MockMvc is the companion tool for testing Spring MVC controllers in isolation without starting a real HTTP server.",

  realWorldAnalogy: {
    title: "Flight Simulator vs. Real Aircraft",
    body:
      "A pilot learning instrument procedures uses a flight simulator instead of a real aircraft. " +
      "The simulator (the mock) behaves exactly as programmed: 'when you pull back on the stick, the altimeter rises' — without any of the cost, risk, or unpredictability of a real plane. " +
      "You can verify the pilot followed the correct checklist steps (verify() in Mockito) and assert that the instruments showed the right values (assertThat). " +
      "Once the unit behaviour is confirmed in the simulator, integration tests with the real aircraft validate end-to-end scenarios."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@Mock, @InjectMocks, and when().thenReturn()",
      explanation:
        "@Mock creates a mock of an interface or class. @InjectMocks creates a real instance of the class under test and injects all @Mock fields into it (via constructor, setter, or field injection). " +
        "when(mock.method(args)).thenReturn(value) stubs the method to return a controlled value. " +
        "Use @ExtendWith(MockitoExtension.class) to activate Mockito annotations in JUnit 5.",
      code:
`import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)   // activates @Mock / @InjectMocks
class OrderServiceTest {

    @Mock
    OrderRepository orderRepository;   // mock — no real DB

    @Mock
    InventoryClient inventoryClient;   // mock — no real HTTP call

    @InjectMocks
    OrderService orderService;         // real class, dependencies injected above

    @Test
    void createOrder_savesAndReturnsOrder() {
        // Arrange — stub the mock's behaviour
        Order saved = new Order("SKU-001", 2);
        saved.setId(42L);
        when(inventoryClient.hasStock("SKU-001", 2)).thenReturn(true);
        when(orderRepository.save(any(Order.class))).thenReturn(saved);

        // Act
        Order result = orderService.create("SKU-001", 2);

        // Assert
        assertThat(result.getId()).isEqualTo(42L);

        // Verify interactions
        verify(inventoryClient).hasStock("SKU-001", 2);
        verify(orderRepository).save(any(Order.class));
        verifyNoMoreInteractions(inventoryClient, orderRepository);
    }
}`
    },
    {
      step: 2,
      title: "verify() and Argument Matchers",
      explanation:
        "verify(mock).method(args) asserts that the method was called with those arguments. " +
        "Argument matchers like any(), eq(), anyString(), argThat(predicate) let you match loosely or precisely. " +
        "verify(mock, times(n)) checks call count; never() asserts the method was never invoked. " +
        "ArgumentCaptor lets you capture the actual argument passed to a mock for deeper assertions.",
      code:
`import org.mockito.ArgumentCaptor;

@ExtendWith(MockitoExtension.class)
class EmailServiceTest {

    @Mock
    EmailSender emailSender;

    @InjectMocks
    NotificationService notificationService;

    @Test
    void onUserRegistered_sendsWelcomeEmail() {
        notificationService.onUserRegistered(new User("alice@example.com", "Alice"));

        // Capture the EmailMessage passed to emailSender
        ArgumentCaptor<EmailMessage> captor = ArgumentCaptor.forClass(EmailMessage.class);
        verify(emailSender, times(1)).send(captor.capture());

        EmailMessage sent = captor.getValue();
        assertThat(sent.getTo()).isEqualTo("alice@example.com");
        assertThat(sent.getSubject()).containsIgnoringCase("welcome");
    }

    @Test
    void onUserRegistered_doesNotSendEmailToAdmin() {
        notificationService.onUserRegistered(new User("admin@example.com", "Admin"));

        // Admin users must NOT receive the welcome email
        verify(emailSender, never()).send(any());
    }
}`
    },
    {
      step: 3,
      title: "@MockBean and MockMvc with @WebMvcTest",
      explanation:
        "@WebMvcTest loads only the web layer (controllers, filters, Jackson) without the full application context — fast and focused. " +
        "@MockBean replaces a Spring-managed bean in the context with a Mockito mock. " +
        "MockMvc lets you fire HTTP requests against controllers and assert on the response status, headers, and body without starting a real server.",
      code:
`import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.beans.factory.annotation.Autowired;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ProductController.class)   // only loads web layer
class ProductControllerTest {

    @Autowired
    MockMvc mockMvc;                    // auto-configured by @WebMvcTest

    @MockBean
    ProductService productService;      // replaces real bean in Spring context

    @Test
    void getProduct_returnsJsonAndStatus200() throws Exception {
        Product product = new Product(1L, "Laptop", 999.99);
        when(productService.findById(1L)).thenReturn(product);

        mockMvc.perform(get("/api/products/1")
                .accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("\$.id").value(1))
            .andExpect(jsonPath("\$.name").value("Laptop"))
            .andExpect(jsonPath("\$.price").value(999.99));

        verify(productService).findById(1L);
    }

    @Test
    void getProduct_notFound_returns404() throws Exception {
        when(productService.findById(99L))
            .thenThrow(new ProductNotFoundException(99L));

        mockMvc.perform(get("/api/products/99"))
            .andExpect(status().isNotFound());
    }
}`
    }
  ],

  keyTakeaways: [
    "@Mock creates mock objects; @InjectMocks creates the real class under test with mocks injected.",
    "when(mock.method()).thenReturn(value) stubs behaviour; verify(mock).method() asserts it was called.",
    "ArgumentCaptor captures arguments passed to mocks for detailed post-invocation assertions.",
    "@WebMvcTest loads only the Spring MVC layer — fast controller tests without a full context.",
    "@MockBean registers a Mockito mock as a Spring bean inside a test application context slice.",
    "MockMvc performs HTTP requests against controllers and asserts on status, headers, and JSON body."
  ],

  practiceQuestions: [
    mcq(
      "sbc-mockito-q1",
      "Which annotation registers a Mockito mock as a replacement bean inside the Spring application context during a slice test?",
      ["@Mock", "@InjectMocks", "@MockBean", "@Spy"],
      "@MockBean",
      "@MockBean (from spring-boot-test) adds a Mockito mock to the Spring ApplicationContext, replacing any existing bean of the same type. @Mock creates a mock outside of Spring — it requires @ExtendWith(MockitoExtension.class) and is used in pure unit tests."
    ),
    coding(
      "sbc-mockito-c1",
      "Write a @WebMvcTest for a POST /api/users endpoint that accepts a JSON body and calls UserService.create(). Use @MockBean to stub the service. Assert status 201 and that the response body contains the created user's id. Use MockMvc and Mockito verify().",
`@RestController
@RequestMapping("/api/users")
class UserController {
    private final UserService userService;
    UserController(UserService userService) { this.userService = userService; }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public User createUser(@RequestBody CreateUserRequest req) {
        return userService.create(req.email(), req.name());
    }
}
// TODO: write UserControllerTest
`,
`@WebMvcTest(UserController.class)
class UserControllerTest {

    @Autowired MockMvc mockMvc;
    @Autowired ObjectMapper objectMapper;
    @MockBean UserService userService;

    @Test
    void createUser_returns201WithUser() throws Exception {
        User created = new User(7L, "alice@example.com", "Alice");
        when(userService.create("alice@example.com", "Alice")).thenReturn(created);

        String body = objectMapper.writeValueAsString(
            new CreateUserRequest("alice@example.com", "Alice"));

        mockMvc.perform(post("/api/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("\$.id").value(7))
            .andExpect(jsonPath("\$.email").value("alice@example.com"));

        verify(userService).create("alice@example.com", "Alice");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. Integration Testing
// ─────────────────────────────────────────────
const TOPIC_INTEGRATION_TESTING = {
  id: "integration-testing",
  title: "Integration Testing",
  courseId: "spring-boot-core",
  section: "sbc-testing",
  prev: "mockito",
  next: "file-upload",

  introduction:
    "Integration tests verify that multiple layers of your application (controller → service → repository → database) work together correctly. " +
    "@SpringBootTest loads the full application context, making it the go-to annotation for integration tests. " +
    "@AutoConfigureMockMvc attaches a MockMvc instance wired to the real context, letting you test HTTP handling end-to-end without a running server. " +
    "For database interactions Spring Boot automatically swaps your production DataSource for an embedded H2 in-memory database when H2 is on the test classpath, keeping tests fast and isolated. " +
    "TestRestTemplate provides a convenient HTTP client for tests that do start a real server (webEnvironment = RANDOM_PORT).",

  realWorldAnalogy: {
    title: "Full Dress Rehearsal vs. Scene Run-Through",
    body:
      "Unit tests are like rehearsing individual scenes: the actor (class under test) performs with stand-ins (mocks) playing every other role. " +
      "Integration tests are the full dress rehearsal: the entire cast and crew work together on a real (but private) stage — the costume department (database), the lighting team (messaging), and the props team (external APIs) all participate. " +
      "You do not perform in a public venue (production database); instead you use a dedicated rehearsal space (H2 in-memory) that mirrors production without the risk. " +
      "If the dress rehearsal runs smoothly, you have confidence the opening night performance will too."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@SpringBootTest and @AutoConfigureMockMvc",
      explanation:
        "@SpringBootTest starts a full Spring application context, including all beans, auto-configuration, and (by default) without a real HTTP server. " +
        "Pairing it with @AutoConfigureMockMvc injects a MockMvc that routes requests through the full dispatcher servlet stack — controllers, filters, interceptors — exactly as in production, but in-process. " +
        "This gives you real end-to-end coverage while remaining fast.",
      code:
`import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.beans.factory.annotation.Autowired;

@SpringBootTest                      // full application context
@AutoConfigureMockMvc                // wires MockMvc into the context
@Transactional                       // rolls back after each test
class UserIntegrationTest {

    @Autowired MockMvc mockMvc;
    @Autowired ObjectMapper objectMapper;
    @Autowired UserRepository userRepository;

    @Test
    void createUser_persistsToDatabase() throws Exception {
        String body = """
            { "email": "alice@example.com", "name": "Alice" }
            """;

        mockMvc.perform(post("/api/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("\$.id").isNumber());

        // Verify it was really persisted
        assertThat(userRepository.findByEmail("alice@example.com")).isPresent();
    }
}`
    },
    {
      step: 2,
      title: "H2 In-Memory Database for Tests",
      explanation:
        "Add H2 to the test classpath (scope test in Maven / testImplementation in Gradle). " +
        "Spring Boot auto-configures H2 when it detects no production DataSource bean and H2 is present, or you can force it via application-test.properties. " +
        "Use @Sql to run setup/teardown SQL scripts, or @DataJpaTest for a lighter slice that loads only the persistence layer.",
      code:
`// src/test/resources/application-test.properties
// spring.datasource.url=jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1
// spring.datasource.driver-class-name=org.h2.Driver
// spring.jpa.hibernate.ddl-auto=create-drop

// build.gradle (test scope — no changes to production classpath)
// testImplementation 'com.h2database:h2'

@DataJpaTest          // loads only JPA layer — uses H2 automatically
class ProductRepositoryTest {

    @Autowired ProductRepository productRepository;

    @Test
    void findByCategory_returnsMatchingProducts() {
        productRepository.save(new Product("Laptop", "ELECTRONICS", 999.99));
        productRepository.save(new Product("Chair",  "FURNITURE",   199.99));

        List<Product> electronics = productRepository.findByCategory("ELECTRONICS");

        assertThat(electronics)
            .hasSize(1)
            .extracting(Product::getName)
            .containsExactly("Laptop");
    }
}

// Explicit H2 config only needed when overriding the default
@SpringBootTest
@ActiveProfiles("test")   // loads application-test.properties
class OrderServiceIntegrationTest { /* ... */ }`
    },
    {
      step: 3,
      title: "TestRestTemplate for Real-Server Tests",
      explanation:
        "When you need to test across a real network stack (e.g., to verify HTTPS, cookies, or redirect handling) use webEnvironment = RANDOM_PORT. " +
        "Spring Boot injects a TestRestTemplate pre-configured with the random port. " +
        "It follows redirects by default and does not throw on 4xx/5xx responses — check ResponseEntity.getStatusCode() instead.",
      code:
`@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class ProductApiIntegrationTest {

    @Autowired
    TestRestTemplate restTemplate;    // auto-configured with the random port

    @LocalServerPort
    int port;                         // injected random port (for building custom URLs)

    @Test
    void getProduct_returnsCorrectJson() {
        ResponseEntity<Product> response =
            restTemplate.getForEntity("/api/products/1", Product.class);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().getName()).isNotBlank();
    }

    @Test
    void createProduct_andRetrieveIt() {
        Product newProduct = new Product(null, "Widget", "GADGET", 29.99);

        ResponseEntity<Product> created =
            restTemplate.postForEntity("/api/products", newProduct, Product.class);

        assertThat(created.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        Long id = created.getBody().getId();

        ResponseEntity<Product> fetched =
            restTemplate.getForEntity("/api/products/" + id, Product.class);
        assertThat(fetched.getBody().getName()).isEqualTo("Widget");
    }
}`
    }
  ],

  keyTakeaways: [
    "@SpringBootTest loads the complete application context; combine with @AutoConfigureMockMvc for in-process HTTP tests.",
    "@DataJpaTest loads only the JPA slice — faster than @SpringBootTest for repository tests.",
    "H2 in-memory database is auto-configured by Spring Boot when H2 is on the test classpath.",
    "@Transactional on a test class rolls back database changes after each test method, keeping tests isolated.",
    "TestRestTemplate is used with webEnvironment = RANDOM_PORT for full-stack HTTP integration tests.",
    "@ActiveProfiles(\"test\") loads application-test.properties, allowing test-specific configuration overrides."
  ],

  practiceQuestions: [
    mcq(
      "sbc-integration-q1",
      "Which combination correctly sets up a full Spring Boot integration test that fires real HTTP requests on a random port?",
      [
        "@SpringBootTest with @AutoConfigureMockMvc",
        "@SpringBootTest(webEnvironment = RANDOM_PORT) with TestRestTemplate",
        "@WebMvcTest with @MockBean",
        "@DataJpaTest with TestEntityManager"
      ],
      "@SpringBootTest(webEnvironment = RANDOM_PORT) with TestRestTemplate",
      "@SpringBootTest(webEnvironment = RANDOM_PORT) starts the embedded server on a random available port. TestRestTemplate is auto-configured to hit that port. @AutoConfigureMockMvc uses an in-process mock dispatcher, not a real HTTP server."
    ),
    coding(
      "sbc-integration-c1",
      "Write a @SpringBootTest integration test for a GET /api/items endpoint backed by a JPA repository. Use H2 in-memory database. Pre-populate one item using the repository directly in @BeforeEach, then use MockMvc to GET the endpoint and assert the item appears in the JSON response.",
`// src/main/java/...
@Entity class Item { @Id @GeneratedValue Long id; String name; double price; }
interface ItemRepository extends JpaRepository<Item, Long> {}
@RestController @RequestMapping("/api/items")
class ItemController {
    @Autowired ItemRepository repo;
    @GetMapping public List<Item> all() { return repo.findAll(); }
}
// TODO: write ItemIntegrationTest
`,
`@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class ItemIntegrationTest {

    @Autowired MockMvc mockMvc;
    @Autowired ItemRepository itemRepository;

    @BeforeEach
    void seed() {
        itemRepository.deleteAll();
        itemRepository.save(new Item(null, "Widget", 9.99));
    }

    @Test
    void getAllItems_returnsSeededItem() throws Exception {
        mockMvc.perform(get("/api/items").accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("\$").isArray())
            .andExpect(jsonPath("\$[0].name").value("Widget"))
            .andExpect(jsonPath("\$[0].price").value(9.99));
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 9 — sbc-file-handling
// ─────────────────────────────────────────────

// 4. File Upload
// ─────────────────────────────────────────────
const TOPIC_FILE_UPLOAD = {
  id: "file-upload",
  title: "File Upload",
  courseId: "spring-boot-core",
  section: "sbc-file-handling",
  prev: "integration-testing",
  next: "file-download",

  introduction:
    "Spring Boot handles multipart file uploads through Spring MVC's MultipartFile abstraction. " +
    "A controller method accepts a MultipartFile parameter bound via @RequestParam (or @RequestPart for JSON + file mixed). " +
    "You configure upload limits in application.properties (spring.servlet.multipart.max-file-size, max-request-size). " +
    "After receiving the file you typically validate its content type and size, then persist it — either to the local filesystem using Files.copy(), to an S3 bucket via the AWS SDK, or to a database as a BLOB. " +
    "Spring Boot auto-configures StandardServletMultipartResolver when spring-boot-starter-web is present.",

  realWorldAnalogy: {
    title: "Postal Package Delivery and Inspection",
    body:
      "A file upload is like receiving a package at a security checkpoint. " +
      "The courier (HTTP request) hands the parcel (MultipartFile) to the reception desk (controller endpoint). " +
      "The reception desk first checks the label (content-type) and weighs the package (file size) against the allowed limits — oversized or wrong-type parcels are rejected immediately (validation). " +
      "Once cleared, the parcel is placed in the correct storage room: a local shelf (filesystem), an offsite warehouse (S3), or a secure vault (database BLOB). " +
      "The sender receives a receipt (response with the stored file's URL or ID)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Multipart Endpoint with @RequestParam MultipartFile",
      explanation:
        "Annotate your controller method parameter with @RequestParam(\"file\") MultipartFile file. " +
        "The method can also accept additional form fields as @RequestParam strings. " +
        "Spring automatically parses the multipart/form-data request and populates the MultipartFile object, giving you access to the original filename, content type, size, and an InputStream.",
      code:
`@RestController
@RequestMapping("/api/files")
public class FileUploadController {

    private final FileStorageService storageService;

    FileUploadController(FileStorageService storageService) {
        this.storageService = storageService;
    }

    @PostMapping("/upload")
    public ResponseEntity<FileUploadResponse> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "description", required = false) String description) {

        // Basic validation before delegating to service
        if (file.isEmpty()) {
            throw new IllegalArgumentException("Uploaded file must not be empty");
        }

        String storedPath = storageService.store(file, description);

        FileUploadResponse response = new FileUploadResponse(
            file.getOriginalFilename(),
            file.getSize(),
            file.getContentType(),
            storedPath
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}

// application.properties
// spring.servlet.multipart.max-file-size=10MB
// spring.servlet.multipart.max-request-size=15MB`
    },
    {
      step: 2,
      title: "File Validation: Content-Type and Size Checks",
      explanation:
        "Never trust the client-supplied content type alone — a malicious actor can set any MIME type. " +
        "Validate file size against your business limit, check the content type against an allowlist, and optionally use Apache Tika to detect the real MIME type by reading the file's magic bytes. " +
        "Throw a descriptive exception (caught by @ControllerAdvice) on validation failure.",
      code:
`@Service
public class FileValidationService {

    private static final long MAX_SIZE_BYTES = 10 * 1024 * 1024L;  // 10 MB
    private static final Set<String> ALLOWED_TYPES = Set.of(
        "image/jpeg", "image/png", "application/pdf"
    );

    public void validate(MultipartFile file) {
        if (file.getSize() > MAX_SIZE_BYTES) {
            throw new FileTooLargeException(
                "File size " + file.getSize() + " exceeds limit of " + MAX_SIZE_BYTES);
        }

        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_TYPES.contains(contentType)) {
            throw new InvalidFileTypeException(
                "Content type '" + contentType + "' is not allowed. " +
                "Permitted types: " + ALLOWED_TYPES);
        }

        String originalName = file.getOriginalFilename();
        if (originalName != null && originalName.contains("..")) {
            // Prevent path traversal attacks
            throw new InvalidFileNameException("Filename contains illegal path sequence");
        }
    }
}

// Integrate in service
@Service
public class FileStorageService {

    private final Path storageRoot = Paths.get("uploads");
    private final FileValidationService validator;

    public String store(MultipartFile file, String description) {
        validator.validate(file);

        String safeName = UUID.randomUUID() + "_" +
            StringUtils.cleanPath(file.getOriginalFilename());
        Path target = storageRoot.resolve(safeName);
        Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
        return target.toString();
    }
}`
    },
    {
      step: 3,
      title: "Saving to Local Disk and Amazon S3",
      explanation:
        "For local storage use Files.copy(inputStream, targetPath). " +
        "Initialise the upload directory in @PostConstruct. " +
        "For S3 use the AWS SDK v2 S3Client.putObject() passing a RequestBody from the file bytes. " +
        "Return the stored file's reference (path or S3 URL) so the caller can later retrieve or link to it.",
      code:
`// ── Local filesystem storage ──────────────────────
@Service
public class LocalFileStorageService implements FileStorageService {

    private final Path uploadDir;

    @PostConstruct
    void init() throws IOException {
        Files.createDirectories(uploadDir);   // ensure the directory exists
    }

    @Override
    public String store(MultipartFile file, String description) {
        String filename = UUID.randomUUID() + "_" +
            StringUtils.cleanPath(file.getOriginalFilename());
        Path dest = uploadDir.resolve(filename);
        Files.copy(file.getInputStream(), dest, StandardCopyOption.REPLACE_EXISTING);
        return "/uploads/" + filename;   // relative URL returned to client
    }
}

// ── Amazon S3 storage ─────────────────────────────
@Service
public class S3FileStorageService implements FileStorageService {

    private final S3Client s3;
    private final String bucketName;

    @Override
    public String store(MultipartFile file, String description) {
        String key = "uploads/" + UUID.randomUUID() + "_" +
            StringUtils.cleanPath(file.getOriginalFilename());

        PutObjectRequest request = PutObjectRequest.builder()
            .bucket(bucketName)
            .key(key)
            .contentType(file.getContentType())
            .contentLength(file.getSize())
            .build();

        s3.putObject(request, RequestBody.fromInputStream(
            file.getInputStream(), file.getSize()));

        // Return the public URL or the S3 key depending on bucket policy
        return "https://" + bucketName + ".s3.amazonaws.com/" + key;
    }
}`
    }
  ],

  keyTakeaways: [
    "Use @RequestParam MultipartFile to bind an uploaded file in a Spring MVC controller method.",
    "Configure spring.servlet.multipart.max-file-size and max-request-size in application.properties.",
    "Always validate file size, content type (MIME allowlist), and filename (path traversal prevention).",
    "Files.copy(multipartFile.getInputStream(), targetPath) saves the file to the local filesystem.",
    "For S3 uploads use AWS SDK v2 S3Client.putObject() with a RequestBody built from the file's InputStream.",
    "Return the stored file's identifier (path or URL) in the response so the client can reference or retrieve it."
  ],

  practiceQuestions: [
    mcq(
      "sbc-file-upload-q1",
      "Which property limits the maximum size of a single uploaded file in Spring Boot?",
      [
        "spring.servlet.multipart.max-request-size",
        "spring.servlet.multipart.max-file-size",
        "server.upload.limit",
        "spring.mvc.multipart.max-size"
      ],
      "spring.servlet.multipart.max-file-size",
      "spring.servlet.multipart.max-file-size controls the maximum size of a single file in a multipart request. spring.servlet.multipart.max-request-size limits the total request size including all parts."
    ),
    coding(
      "sbc-file-upload-c1",
      "Write a Spring Boot controller endpoint POST /api/images that accepts an image file (JPEG or PNG only, max 5 MB). Validate the content type and size, save to a local 'images' directory with a UUID-prefixed filename, and return a 201 response with the stored filename.",
`@RestController
@RequestMapping("/api/images")
public class ImageController {
    // TODO: inject storage path and implement upload endpoint
}
`,
`@RestController
@RequestMapping("/api/images")
public class ImageController {

    private static final long MAX_SIZE = 5 * 1024 * 1024L;
    private static final Set<String> ALLOWED = Set.of("image/jpeg", "image/png");
    private final Path imageDir = Paths.get("images");

    @PostConstruct
    void init() throws IOException { Files.createDirectories(imageDir); }

    @PostMapping
    public ResponseEntity<Map<String, String>> upload(
            @RequestParam("file") MultipartFile file) throws IOException {

        if (file.isEmpty()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Empty file");
        if (file.getSize() > MAX_SIZE) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "File too large");
        if (!ALLOWED.contains(file.getContentType()))
            throw new ResponseStatusException(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Unsupported type");

        String name = UUID.randomUUID() + "_" + StringUtils.cleanPath(file.getOriginalFilename());
        Files.copy(file.getInputStream(), imageDir.resolve(name), StandardCopyOption.REPLACE_EXISTING);

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("filename", name));
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. File Download
// ─────────────────────────────────────────────
const TOPIC_FILE_DOWNLOAD = {
  id: "file-download",
  title: "File Download",
  courseId: "spring-boot-core",
  section: "sbc-file-handling",
  prev: "file-upload",
  next: "controller-advice",

  introduction:
    "Serving files from a Spring Boot controller is done by returning a Resource wrapped in a ResponseEntity. " +
    "Spring MVC can stream the resource content directly from a file, classpath, URL, or InputStream. " +
    "The two most common Resource implementations are UrlResource (for filesystem paths) and InputStreamResource (for streams from databases or S3). " +
    "You set the Content-Disposition response header to 'attachment; filename=...' to trigger a browser download dialog, or 'inline' to let the browser render the file in the tab. " +
    "Always set the correct Content-Type so browsers and HTTP clients handle the bytes correctly.",

  realWorldAnalogy: {
    title: "Library Book Checkout",
    body:
      "When you request a file download the server behaves like a librarian. " +
      "You provide a reference number (the file identifier in the URL path). " +
      "The librarian locates the book on the shelf (resolves the Resource from the filesystem or cloud storage), checks it exists and you have permission to borrow it (security validation), stamps the checkout slip (Content-Disposition header telling you this is a take-away copy), and hands you the book through the counter window (streams the bytes in the response body). " +
      "If the book is reference-only (inline content type like an image for a web page), they let you read it at the desk instead of taking it home."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Returning a Resource with ResponseEntity",
      explanation:
        "Resolve the file to a Resource using UrlResource(path.toUri()) or ResourceLoader. " +
        "Check resource.exists() and resource.isReadable() before serving. " +
        "Build a ResponseEntity<Resource> with the Content-Disposition and Content-Type headers.",
      code:
`@RestController
@RequestMapping("/api/files")
public class FileDownloadController {

    private final Path uploadDir = Paths.get("uploads");

    @GetMapping("/{filename:.+}")          // :.+ allows dots in path variable
    public ResponseEntity<Resource> download(@PathVariable String filename) {

        Path filePath = uploadDir.resolve(filename).normalize();

        // Prevent path traversal: ensure resolved path is inside uploadDir
        if (!filePath.startsWith(uploadDir)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid filename");
        }

        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,
                "File not found: " + filename);
        }

        String contentType = detectContentType(filePath);

        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(contentType))
            .header(HttpHeaders.CONTENT_DISPOSITION,
                "attachment; filename=\"" + resource.getFilename() + "\"")
            .body(resource);
    }

    private String detectContentType(Path path) {
        try {
            String ct = Files.probeContentType(path);
            return ct != null ? ct : "application/octet-stream";
        } catch (IOException e) {
            return "application/octet-stream";
        }
    }
}`
    },
    {
      step: 2,
      title: "Content-Disposition Header: attachment vs inline",
      explanation:
        "The Content-Disposition header controls how the browser handles the response. " +
        "'attachment; filename=...' triggers a Save-As dialog. " +
        "'inline' tells the browser to render the content in the current tab if it can (e.g., images, PDFs). " +
        "Use ContentDisposition builder from Spring's HttpHeaders for safe header construction.",
      code:
`@GetMapping("/view/{filename:.+}")
public ResponseEntity<Resource> view(@PathVariable String filename) {
    Resource resource = loadResource(filename);
    String contentType = detectContentType(filename);

    // inline — browser renders PDF/image in tab
    ContentDisposition disposition = ContentDisposition.inline()
        .filename(resource.getFilename(), StandardCharsets.UTF_8)
        .build();

    return ResponseEntity.ok()
        .contentType(MediaType.parseMediaType(contentType))
        .header(HttpHeaders.CONTENT_DISPOSITION, disposition.toString())
        .body(resource);
}

@GetMapping("/download/{filename:.+}")
public ResponseEntity<Resource> download(@PathVariable String filename) {
    Resource resource = loadResource(filename);
    String contentType = detectContentType(filename);

    // attachment — triggers Save-As dialog
    ContentDisposition disposition = ContentDisposition.attachment()
        .filename(resource.getFilename(), StandardCharsets.UTF_8)
        .build();

    return ResponseEntity.ok()
        .contentType(MediaType.parseMediaType(contentType))
        .header(HttpHeaders.CONTENT_DISPOSITION, disposition.toString())
        .contentLength(resource.contentLength())   // enables progress bar
        .body(resource);
}

private Resource loadResource(String filename) {
    Path path = Paths.get("uploads").resolve(filename).normalize();
    Resource res = new UrlResource(path.toUri());
    if (!res.exists()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Not found");
    return res;
}`
    },
    {
      step: 3,
      title: "InputStreamResource for S3 and Database BLOBs",
      explanation:
        "When the file comes from a non-filesystem source (S3, database BLOB) use InputStreamResource to wrap the InputStream. " +
        "Unlike UrlResource, InputStreamResource cannot determine content length automatically, so set it explicitly if known. " +
        "Close the InputStream after the response is written — Spring does this automatically when the response body is fully written.",
      code:
`// ── Streaming from Amazon S3 ──────────────────────
@GetMapping("/s3/{key}")
public ResponseEntity<Resource> downloadFromS3(@PathVariable String key) {
    GetObjectRequest getReq = GetObjectRequest.builder()
        .bucket(bucketName)
        .key("uploads/" + key)
        .build();

    ResponseInputStream<GetObjectResponse> s3Stream = s3Client.getObject(getReq);
    GetObjectResponse metadata = s3Stream.response();

    Resource resource = new InputStreamResource(s3Stream);

    return ResponseEntity.ok()
        .contentType(MediaType.parseMediaType(metadata.contentType()))
        .contentLength(metadata.contentLength())
        .header(HttpHeaders.CONTENT_DISPOSITION,
            ContentDisposition.attachment().filename(key).build().toString())
        .body(resource);
}

// ── Streaming from database BLOB ──────────────────
@GetMapping("/db/{id}")
public ResponseEntity<Resource> downloadFromDb(@PathVariable Long id) {
    FileRecord record = fileRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

    InputStream blobStream = new ByteArrayInputStream(record.getData());
    Resource resource = new InputStreamResource(blobStream);

    return ResponseEntity.ok()
        .contentType(MediaType.parseMediaType(record.getContentType()))
        .contentLength(record.getData().length)
        .header(HttpHeaders.CONTENT_DISPOSITION,
            ContentDisposition.attachment()
                .filename(record.getOriginalName(), StandardCharsets.UTF_8)
                .build().toString())
        .body(resource);
}`
    }
  ],

  keyTakeaways: [
    "Return ResponseEntity<Resource> from a controller method to stream file content.",
    "UrlResource wraps a filesystem path; InputStreamResource wraps any InputStream (S3, BLOB).",
    "Always call resource.exists() and resource.isReadable() before serving to give meaningful 404 errors.",
    "Content-Disposition: attachment triggers browser Save-As; inline allows in-browser rendering.",
    "Use ContentDisposition builder (Spring) to safely encode Unicode filenames in the header.",
    "Set Content-Length when known so the browser can show a download progress bar."
  ],

  practiceQuestions: [
    mcq(
      "sbc-file-download-q1",
      "Which Content-Disposition value instructs the browser to display the file in the browser tab rather than downloading it?",
      ["attachment", "inline", "render", "display"],
      "inline",
      "Content-Disposition: inline tells the browser to attempt to render the content in the current context (e.g., display a PDF or image). Content-Disposition: attachment always triggers a download/Save-As dialog regardless of file type."
    ),
    coding(
      "sbc-file-download-c1",
      "Write a Spring Boot controller endpoint GET /api/reports/{id} that reads a report file from a 'reports' directory, detects the MIME type, and returns it as an attachment download. Include path-traversal prevention and a 404 for missing files.",
`@RestController
@RequestMapping("/api/reports")
public class ReportController {
    private final Path reportsDir = Paths.get("reports");
    // TODO: implement download endpoint
}
`,
`@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final Path reportsDir = Paths.get("reports");

    @GetMapping("/{id:.+}")
    public ResponseEntity<Resource> downloadReport(@PathVariable String id) throws IOException {
        Path file = reportsDir.resolve(id).normalize();
        if (!file.startsWith(reportsDir)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid id");
        }
        Resource resource = new UrlResource(file.toUri());
        if (!resource.exists() || !resource.isReadable()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Report not found");
        }
        String ct = Files.probeContentType(file);
        if (ct == null) ct = "application/octet-stream";

        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(ct))
            .contentLength(resource.contentLength())
            .header(HttpHeaders.CONTENT_DISPOSITION,
                ContentDisposition.attachment()
                    .filename(resource.getFilename(), StandardCharsets.UTF_8)
                    .build().toString())
            .body(resource);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 10 — sbc-exception-handling
// ─────────────────────────────────────────────

// 6. @ControllerAdvice
// ─────────────────────────────────────────────
const TOPIC_CONTROLLER_ADVICE = {
  id: "controller-advice",
  title: "@ControllerAdvice",
  courseId: "spring-boot-core",
  section: "sbc-exception-handling",
  prev: "file-download",
  next: "exception-handler",

  introduction:
    "@ControllerAdvice (and its REST-specific variant @RestControllerAdvice) is a Spring MVC mechanism for centralising cross-cutting concerns across all controllers in your application. " +
    "Its most common use is global exception handling: instead of writing try-catch blocks or @ExceptionHandler methods inside every controller, you declare a single @RestControllerAdvice class that intercepts exceptions thrown anywhere in the web layer and maps them to structured HTTP responses. " +
    "You can also use @ControllerAdvice to share @ModelAttribute and @InitBinder setup across controllers. " +
    "The advice class is discovered by component scanning — no extra registration required.",

  realWorldAnalogy: {
    title: "Hospital Triage Desk",
    body:
      "Imagine every Spring controller is a specialist doctor: a cardiologist, a dermatologist, a neurologist. " +
      "Without @ControllerAdvice each doctor would have to manage their own emergency procedures for patients who arrive in crisis — duplicating effort and risking inconsistency. " +
      "@RestControllerAdvice is the triage desk at the hospital entrance. " +
      "Every patient (exception) is routed here first. " +
      "Trained triage nurses (@ExceptionHandler methods) assess the severity (exception type) and route the patient to the appropriate response: a bandage (400 Bad Request), an urgent referral (500 Internal Server Error), or a prescription (404 Not Found with a standardised error body). " +
      "The specialist doctors focus entirely on their area of expertise, knowing the triage desk handles all unexpected emergencies consistently."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@RestControllerAdvice Catching Multiple Exception Types",
      explanation:
        "@RestControllerAdvice = @ControllerAdvice + @ResponseBody. " +
        "Each @ExceptionHandler method declares the exception type(s) it handles. " +
        "Spring picks the most-specific handler for a given exception (subclass wins over superclass). " +
        "Set the HTTP status with @ResponseStatus or by returning a ResponseEntity.",
      code:
`import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.http.ResponseEntity;

@RestControllerAdvice                // applies to all controllers globally
public class GlobalExceptionHandler {

    // ── 404 Not Found ──────────────────────────────
    @ExceptionHandler(ResourceNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErrorResponse handleNotFound(ResourceNotFoundException ex) {
        return new ErrorResponse("NOT_FOUND", ex.getMessage());
    }

    // ── 400 Bad Request — business validation ──────
    @ExceptionHandler(BusinessValidationException.class)
    public ResponseEntity<ErrorResponse> handleValidation(BusinessValidationException ex) {
        ErrorResponse body = new ErrorResponse("VALIDATION_ERROR", ex.getMessage());
        return ResponseEntity.badRequest().body(body);
    }

    // ── 409 Conflict ───────────────────────────────
    @ExceptionHandler(DuplicateResourceException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public ErrorResponse handleDuplicate(DuplicateResourceException ex) {
        return new ErrorResponse("CONFLICT", ex.getMessage());
    }

    // ── 500 fallback for all other exceptions ──────
    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public ErrorResponse handleGeneric(Exception ex) {
        // Log the full stack trace here; do NOT expose it to the client
        return new ErrorResponse("INTERNAL_ERROR", "An unexpected error occurred");
    }
}

record ErrorResponse(String code, String message) {}`
    },
    {
      step: 2,
      title: "Handling Bean Validation (@Valid) Errors",
      explanation:
        "When @Valid or @Validated fails on a request body, Spring throws MethodArgumentNotValidException containing all constraint violations. " +
        "Extract the field errors from the BindingResult and return them as a structured list so the client knows exactly which fields are invalid.",
      code:
`@ExceptionHandler(MethodArgumentNotValidException.class)
@ResponseStatus(HttpStatus.BAD_REQUEST)
public ValidationErrorResponse handleMethodArgumentNotValid(
        MethodArgumentNotValidException ex) {

    List<FieldError> fieldErrors = ex.getBindingResult()
        .getFieldErrors()
        .stream()
        .map(fe -> new FieldError(fe.getField(), fe.getDefaultMessage()))
        .toList();

    return new ValidationErrorResponse(
        "VALIDATION_FAILED",
        "Request validation failed",
        fieldErrors
    );
}

// Handles @RequestParam / @PathVariable constraint violations
@ExceptionHandler(ConstraintViolationException.class)
@ResponseStatus(HttpStatus.BAD_REQUEST)
public ErrorResponse handleConstraintViolation(ConstraintViolationException ex) {
    String message = ex.getConstraintViolations().stream()
        .map(cv -> cv.getPropertyPath() + ": " + cv.getMessage())
        .collect(Collectors.joining(", "));
    return new ErrorResponse("CONSTRAINT_VIOLATION", message);
}

record ValidationErrorResponse(String code, String message, List<FieldError> errors) {}
record FieldError(String field, String message) {}`
    },
    {
      step: 3,
      title: "Scoping Advice and Using @ExceptionHandler on ResponseEntity",
      explanation:
        "By default @RestControllerAdvice applies to all controllers. " +
        "You can scope it to specific packages or base classes using the annotations attributes (basePackages, assignableTypes). " +
        "Returning a ResponseEntity<ErrorResponse> from a handler gives you full control over headers (e.g., adding a Retry-After header for 429s).",
      code:
`// Scoped advice — only handles exceptions from the admin package
@RestControllerAdvice(basePackages = "com.example.admin")
public class AdminExceptionHandler {

    @ExceptionHandler(AdminAccessDeniedException.class)
    public ResponseEntity<ErrorResponse> handleAdminDenied(
            AdminAccessDeniedException ex, HttpServletRequest request) {

        ErrorResponse body = new ErrorResponse("ADMIN_FORBIDDEN", ex.getMessage());

        return ResponseEntity.status(HttpStatus.FORBIDDEN)
            .header("X-Error-Trace", request.getRequestURI())
            .body(body);
    }
}

// Adding Retry-After header for rate-limit exceptions
@ExceptionHandler(RateLimitExceededException.class)
public ResponseEntity<ErrorResponse> handleRateLimit(RateLimitExceededException ex) {
    return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
        .header("Retry-After", String.valueOf(ex.getRetryAfterSeconds()))
        .body(new ErrorResponse("RATE_LIMITED",
            "Too many requests. Retry after " + ex.getRetryAfterSeconds() + "s."));
}`
    }
  ],

  keyTakeaways: [
    "@RestControllerAdvice centralises exception handling for all controllers, eliminating per-controller try-catch duplication.",
    "Each @ExceptionHandler method handles one or more exception types; Spring chooses the most-specific match.",
    "MethodArgumentNotValidException is thrown for @Valid failures; extract field errors from BindingResult for a helpful response.",
    "Return ResponseEntity<ErrorResponse> when you need fine-grained control over status code and response headers.",
    "Scope advice to specific packages or controller base classes using basePackages / assignableTypes attributes.",
    "Always log unexpected exceptions server-side but return a generic message to the client to avoid leaking internals."
  ],

  practiceQuestions: [
    mcq(
      "sbc-controller-advice-q1",
      "Which annotation combines @ControllerAdvice and @ResponseBody, making it ideal for REST APIs that return JSON error responses?",
      ["@ExceptionHandler", "@ResponseStatus", "@RestControllerAdvice", "@ResponseBody"],
      "@RestControllerAdvice",
      "@RestControllerAdvice is a meta-annotation that combines @ControllerAdvice (applies globally to all controllers) and @ResponseBody (serialises return values as the HTTP response body). This means handler methods automatically return JSON/XML without needing individual @ResponseBody annotations."
    ),
    coding(
      "sbc-controller-advice-c1",
      "Create a @RestControllerAdvice class that handles: (1) EntityNotFoundException → 404 with an ErrorResponse record, (2) MethodArgumentNotValidException → 400 with a list of field errors, (3) any other Exception → 500 with a generic message. Include appropriate @ResponseStatus or ResponseEntity usage.",
`record ErrorResponse(String code, String message) {}
record ValidationError(String field, String message) {}
record ValidationErrorResponse(String code, List<ValidationError> errors) {}

// TODO: implement GlobalExceptionHandler
`,
`@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(EntityNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErrorResponse handleNotFound(EntityNotFoundException ex) {
        return new ErrorResponse("NOT_FOUND", ex.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ValidationErrorResponse handleValidation(MethodArgumentNotValidException ex) {
        List<ValidationError> errors = ex.getBindingResult().getFieldErrors().stream()
            .map(fe -> new ValidationError(fe.getField(), fe.getDefaultMessage()))
            .toList();
        return new ValidationErrorResponse("VALIDATION_FAILED", errors);
    }

    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public ErrorResponse handleGeneric(Exception ex) {
        return new ErrorResponse("INTERNAL_ERROR", "An unexpected error occurred");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. @ExceptionHandler
// ─────────────────────────────────────────────
const TOPIC_EXCEPTION_HANDLER = {
  id: "exception-handler",
  title: "@ExceptionHandler",
  courseId: "spring-boot-core",
  section: "sbc-exception-handling",
  prev: "controller-advice",
  next: null,

  introduction:
    "@ExceptionHandler is the method-level annotation that designates a method as an exception-handling routine within either a single controller or a @ControllerAdvice class. " +
    "When placed inside a controller it applies only to that controller; when placed inside a @RestControllerAdvice class it applies globally. " +
    "Spring Boot 3.x introduced first-class support for RFC 7807 Problem Details via the ProblemDetail class, which produces a standardised JSON body with fields like type, title, status, detail, and instance. " +
    "For complex domains you may prefer a custom ErrorResponse DTO with business-specific fields (error code, timestamp, correlation ID).",

  realWorldAnalogy: {
    title: "Escalation Routing in a Call Centre",
    body:
      "When a customer calls with a problem, the automated system (Spring's exception resolver) tries to match the call topic (exception type) to the right specialist agent (@ExceptionHandler method). " +
      "A billing dispute (ResourceNotFoundException) goes to the billing team; a password reset (AuthenticationException) goes to the security team. " +
      "If no specialist is available, a default agent (generic Exception handler) picks up and reads a script that does not reveal internal system details. " +
      "The caller always receives a structured ticket summary (ProblemDetail or ErrorResponse DTO) rather than a raw stack trace, ensuring a professional customer experience regardless of what went wrong internally."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Method-Level @ExceptionHandler Inside a Controller",
      explanation:
        "Declare an @ExceptionHandler method inside a @RestController to handle exceptions thrown only by that controller's request mappings. " +
        "The method can accept the exception instance, HttpServletRequest, WebRequest, Locale, or OutputStream as parameters. " +
        "This is useful when a controller has domain-specific error handling that should not apply globally.",
      code:
`@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping("/{id}")
    public Order getOrder(@PathVariable Long id) {
        return orderService.findById(id);   // may throw OrderNotFoundException
    }

    @PostMapping
    public ResponseEntity<Order> createOrder(@Valid @RequestBody CreateOrderRequest req) {
        Order created = orderService.create(req);
        URI location = URI.create("/api/orders/" + created.getId());
        return ResponseEntity.created(location).body(created);
    }

    // ── Handler scoped to THIS controller only ────
    @ExceptionHandler(OrderNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public Map<String, String> handleOrderNotFound(
            OrderNotFoundException ex, HttpServletRequest request) {
        return Map.of(
            "error",    "Order not found",
            "orderId",  ex.getOrderId().toString(),
            "path",     request.getRequestURI()
        );
    }

    @ExceptionHandler(OrderAlreadyCancelledException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public Map<String, String> handleAlreadyCancelled(OrderAlreadyCancelledException ex) {
        return Map.of(
            "error",   "Order already cancelled",
            "message", ex.getMessage()
        );
    }
}`
    },
    {
      step: 2,
      title: "ProblemDetail (RFC 7807) — Spring Boot 3.x",
      explanation:
        "ProblemDetail is a standardised HTTP API error format (RFC 7807 / RFC 9457) natively supported in Spring Framework 6 / Spring Boot 3. " +
        "Create a ProblemDetail with ProblemDetail.forStatusAndDetail(status, detail), optionally set a title, type URI, and custom properties via setProperty(). " +
        "Enable it globally by configuring spring.mvc.problemdetails.enabled=true or by returning ProblemDetail directly from @ExceptionHandler methods.",
      code:
`// application.properties
// spring.mvc.problemdetails.enabled=true   (auto-maps standard Spring exceptions)

@RestControllerAdvice
public class ProblemDetailExceptionHandler {

    @ExceptionHandler(ProductNotFoundException.class)
    public ProblemDetail handleProductNotFound(
            ProductNotFoundException ex, HttpServletRequest request) {

        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
            HttpStatus.NOT_FOUND, ex.getMessage());

        problem.setTitle("Product Not Found");
        problem.setType(URI.create("https://api.example.com/errors/product-not-found"));
        problem.setInstance(URI.create(request.getRequestURI()));

        // Custom extension properties
        problem.setProperty("productId", ex.getProductId());
        problem.setProperty("timestamp", Instant.now());

        return problem;
        /* Produces:
        {
          "type": "https://api.example.com/errors/product-not-found",
          "title": "Product Not Found",
          "status": 404,
          "detail": "Product with id 42 was not found",
          "instance": "/api/products/42",
          "productId": 42,
          "timestamp": "2025-03-15T10:30:00Z"
        }
        */
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail handleValidation(MethodArgumentNotValidException ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
            HttpStatus.BAD_REQUEST, "Request validation failed");
        problem.setTitle("Validation Error");

        List<Map<String, String>> violations = ex.getBindingResult().getFieldErrors()
            .stream()
            .map(fe -> Map.of("field", fe.getField(), "message", fe.getDefaultMessage()))
            .toList();

        problem.setProperty("violations", violations);
        return problem;
    }
}`
    },
    {
      step: 3,
      title: "Custom ErrorResponse DTO with Correlation ID",
      explanation:
        "For enterprise APIs a richer custom ErrorResponse DTO provides consistency across all endpoints. " +
        "Include a timestamp, a correlation ID (from MDC or a request header) for log tracing, and an error code enum for machine-readable classification. " +
        "This lets API consumers parse errors programmatically and lets operations teams correlate error reports with log entries.",
      code:
`// Custom DTO
public record ErrorResponse(
    String correlationId,
    Instant timestamp,
    int status,
    String errorCode,
    String message,
    String path,
    List<String> details
) {
    public static ErrorResponse of(HttpStatus status, String errorCode,
            String message, String path, List<String> details) {
        return new ErrorResponse(
            MDC.get("correlationId"),          // from request filter
            Instant.now(),
            status.value(),
            errorCode,
            message,
            path,
            details
        );
    }
}

@RestControllerAdvice
public class EnterpriseExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(
            ResourceNotFoundException ex, HttpServletRequest request) {

        ErrorResponse body = ErrorResponse.of(
            HttpStatus.NOT_FOUND,
            "RESOURCE_NOT_FOUND",
            ex.getMessage(),
            request.getRequestURI(),
            List.of()
        );
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(
            MethodArgumentNotValidException ex, HttpServletRequest request) {

        List<String> details = ex.getBindingResult().getFieldErrors().stream()
            .map(fe -> fe.getField() + ": " + fe.getDefaultMessage())
            .toList();

        ErrorResponse body = ErrorResponse.of(
            HttpStatus.BAD_REQUEST, "VALIDATION_FAILED",
            "One or more fields are invalid", request.getRequestURI(), details);

        return ResponseEntity.badRequest().body(body);
    }
}`
    }
  ],

  keyTakeaways: [
    "@ExceptionHandler inside a @RestController handles exceptions locally for that controller only.",
    "@ExceptionHandler inside @RestControllerAdvice handles exceptions globally across all controllers.",
    "ProblemDetail (RFC 7807) is the standardised error format in Spring Boot 3.x — use it for new APIs.",
    "ProblemDetail.setProperty() adds custom extension fields (e.g., productId, correlationId).",
    "A custom ErrorResponse DTO with correlationId, timestamp, and errorCode enables machine-readable error handling and log correlation.",
    "Always prefer specific exception types in @ExceptionHandler over catching Exception directly; reserve the generic handler as a last-resort fallback."
  ],

  practiceQuestions: [
    mcq(
      "sbc-exception-handler-q1",
      "Which class introduced in Spring Framework 6 / Spring Boot 3 provides built-in support for the RFC 7807 Problem Details standard?",
      ["ErrorResponse", "ResponseStatusException", "ProblemDetail", "ExceptionDetail"],
      "ProblemDetail",
      "ProblemDetail was introduced in Spring Framework 6 as a first-class implementation of RFC 7807 (Problem Details for HTTP APIs). It includes standard fields (type, title, status, detail, instance) and supports custom extension properties via setProperty(). Enable auto-mapping of Spring exceptions by setting spring.mvc.problemdetails.enabled=true."
    ),
    coding(
      "sbc-exception-handler-c1",
      "Create a custom ErrorResponse record with fields: correlationId (String), timestamp (Instant), status (int), code (String), and message (String). Then write a @RestControllerAdvice that handles ItemNotFoundException → 404 and IllegalArgumentException → 400, both returning ErrorResponse with appropriate codes. Include a fallback handler for all other exceptions returning 500.",
`public record ErrorResponse(
    String correlationId, Instant timestamp,
    int status, String code, String message) {}

class ItemNotFoundException extends RuntimeException {
    public ItemNotFoundException(Long id) { super("Item " + id + " not found"); }
}

// TODO: implement ItemExceptionHandler
`,
`@RestControllerAdvice
public class ItemExceptionHandler {

    @ExceptionHandler(ItemNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErrorResponse handleItemNotFound(ItemNotFoundException ex, HttpServletRequest req) {
        return new ErrorResponse(
            UUID.randomUUID().toString(),
            Instant.now(),
            404,
            "ITEM_NOT_FOUND",
            ex.getMessage()
        );
    }

    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErrorResponse handleBadRequest(IllegalArgumentException ex, HttpServletRequest req) {
        return new ErrorResponse(
            UUID.randomUUID().toString(),
            Instant.now(),
            400,
            "BAD_REQUEST",
            ex.getMessage()
        );
    }

    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public ErrorResponse handleGeneric(Exception ex) {
        return new ErrorResponse(
            UUID.randomUUID().toString(),
            Instant.now(),
            500,
            "INTERNAL_ERROR",
            "An unexpected error occurred"
        );
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const SB_CORE_PART2B = {
  "spring-boot-core::sbc-testing::junit5": TOPIC_JUNIT5,
  "spring-boot-core::sbc-testing::mockito": TOPIC_MOCKITO,
  "spring-boot-core::sbc-testing::integration-testing": TOPIC_INTEGRATION_TESTING,
  "spring-boot-core::sbc-file-handling::file-upload": TOPIC_FILE_UPLOAD,
  "spring-boot-core::sbc-file-handling::file-download": TOPIC_FILE_DOWNLOAD,
  "spring-boot-core::sbc-exception-handling::controller-advice": TOPIC_CONTROLLER_ADVICE,
  "spring-boot-core::sbc-exception-handling::exception-handler": TOPIC_EXCEPTION_HANDLER,
};
