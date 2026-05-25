// topicsSpringBootAdvanced_part2a.js — Spring Boot Advanced: Sections 4–5
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// SECTION 4 — Advanced JPA
// ─────────────────────────────────────────────

// 4.1 Lazy vs Eager Loading
// ─────────────────────────────────────────────
const TOPIC_LAZY_EAGER = {
  id: "lazy-eager-loading",
  title: "Lazy vs Eager Loading",
  courseId: "spring-boot-advanced",
  section: "sba-advanced-jpa",
  prev: "security-filters",
  next: "caching",

  introduction:
    "JPA fetch strategies control when associated entities are loaded from the database. " +
    "EAGER loading fetches associations immediately alongside the owning entity — one query returns everything. " +
    "LAZY loading defers the fetch until you actually access the association — the proxy fires a second query only when needed. " +
    "Choosing the wrong strategy causes either unnecessary data transfer (EAGER on large collections) or the notorious N+1 problem (LAZY inside a loop). " +
    "The fix for N+1 is a JOIN FETCH JPQL clause or an `@EntityGraph` that combines the association into a single query while still defaulting to LAZY everywhere else.",

  realWorldAnalogy: {
    title: "Restaurant Menu vs Full Meal",
    body:
      "EAGER loading is like ordering a set meal — the kitchen sends the main course AND all sides at once, " +
      "whether you plan to eat them or not. LAZY loading is like an à-la-carte menu — you receive the main course " +
      "first, and side dishes are brought to your table only when you ask for them. " +
      "The N+1 problem is like asking the waiter for every side dish one at a time for each guest at a dinner party: " +
      "100 guests means 100 separate trips to the kitchen. JOIN FETCH is the smart waiter who brings all sides " +
      "for every guest in a single trolley run."
  },

  conceptSteps: [
    {
      step: 1,
      title: "FetchType.LAZY vs FetchType.EAGER",
      explanation:
        "`@OneToMany` and `@ManyToMany` default to LAZY; `@ManyToOne` and `@OneToOne` default to EAGER. " +
        "You can override with the `fetch` attribute. LAZY associations are represented by a Hibernate proxy; " +
        "accessing a LAZY association outside a transaction throws `LazyInitializationException`.",
      code:
`@Entity
public class Order {

    @Id @GeneratedValue
    private Long id;

    // LAZY (default for @OneToMany) — items NOT loaded with the order
    @OneToMany(mappedBy = "order", fetch = FetchType.LAZY)
    private List<OrderItem> items;

    // EAGER — customer always loaded with the order
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "customer_id")
    private Customer customer;
}

// N+1 problem — 1 query for orders + N queries for items (one per order)
List<Order> orders = orderRepo.findAll();          // SELECT * FROM orders
for (Order o : orders) {
    System.out.println(o.getItems().size());       // SELECT * FROM order_items WHERE order_id=?
}`
    },
    {
      step: 2,
      title: "Solving N+1 with JOIN FETCH",
      explanation:
        "A JPQL `JOIN FETCH` tells Hibernate to issue one SQL JOIN instead of separate proxy queries. " +
        "This overrides the LAZY default for that specific query only, keeping the entity mapping LAZY everywhere else.",
      code:
`// Repository — one query with JOIN FETCH eliminates N+1
public interface OrderRepository extends JpaRepository<Order, Long> {

    @Query("SELECT o FROM Order o JOIN FETCH o.items WHERE o.status = :status")
    List<Order> findByStatusWithItems(@Param("status") String status);
}

// Alternative: @EntityGraph (no JPQL needed)
@EntityGraph(attributePaths = {"items", "items.product"})
List<Order> findAll();

// Result: single SQL with LEFT OUTER JOIN — zero extra queries
// SELECT o.*, i.*, p.*
//   FROM orders o
//   LEFT OUTER JOIN order_items i ON i.order_id = o.id
//   LEFT OUTER JOIN products p   ON p.id = i.product_id`
    },
    {
      step: 3,
      title: "Detecting N+1 with Hibernate Statistics",
      explanation:
        "Enable Hibernate statistics in `application.properties` to count queries per request. " +
        "A query count much higher than expected signals an N+1 problem. " +
        "Use `spring-boot-starter-actuator` with the `/actuator/metrics/hibernate.statements` endpoint " +
        "or a library like Hypersistence Optimizer in CI.",
      code:
`# application.properties
spring.jpa.properties.hibernate.generate_statistics=true
logging.level.org.hibernate.stat=DEBUG
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE

# Output example (N+1 visible):
# HHH000117: HQL: select o from Order o, time: 3ms, rows: 50
# HHH000117: HQL: select i from OrderItem i where i.order_id=1, time: 1ms, rows: 3
# HHH000117: HQL: select i from OrderItem i where i.order_id=2, time: 1ms, rows: 5
# ... repeated 50 times — classic N+1

# After JOIN FETCH fix:
# HHH000117: HQL: select o from Order o join fetch o.items, time: 4ms, rows: 50`
    }
  ],

  keyTakeaways: [
    "LAZY is the safer default — it avoids loading data you never use.",
    "N+1 occurs when a LAZY association is accessed inside a loop, issuing one extra query per entity.",
    "JOIN FETCH or @EntityGraph consolidates the N+1 into a single SQL JOIN.",
    "Enable Hibernate statistics in development to catch N+1 problems before they reach production.",
    "Never change a mapping to EAGER to 'fix' N+1 — it loads the association in every query forever."
  ],

  practiceQuestions: [
    mcq(
      "lazy-eager-mcq-1",
      "Which of the following correctly describes the N+1 problem in JPA?",
      [
        "One query is issued to fetch the parent entity, then N additional queries are issued to fetch each child association individually.",
        "N queries are issued to fetch parent entities, then 1 query fetches all children at once.",
        "N+1 refers to the number of database connections opened simultaneously.",
        "It occurs only when FetchType.EAGER is used on a @OneToMany association."
      ],
      0,
      "N+1 means: 1 query for the list of parents, then 1 query per parent to load its lazy collection — totalling N+1 queries. JOIN FETCH solves it with a single SQL JOIN."
    ),
    coding(
      "lazy-eager-coding-1",
      "Write a Spring Data JPA repository method that fetches all `Department` entities along with their `employees` collection in a single query, avoiding the N+1 problem. The `Department` entity has a `@OneToMany(fetch = FetchType.LAZY)` field `List<Employee> employees`.",
`public interface DepartmentRepository extends JpaRepository<Department, Long> {
    // TODO: write a method that fetches departments with employees
    // using JOIN FETCH to avoid N+1
}`,
`public interface DepartmentRepository extends JpaRepository<Department, Long> {

    @Query("SELECT DISTINCT d FROM Department d JOIN FETCH d.employees")
    List<Department> findAllWithEmployees();

    // Alternative using @EntityGraph
    @EntityGraph(attributePaths = {"employees"})
    List<Department> findAll();
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 4.2 Caching
// ─────────────────────────────────────────────
const TOPIC_CACHING = {
  id: "caching",
  title: "Caching with Spring Cache",
  courseId: "spring-boot-advanced",
  section: "sba-advanced-jpa",
  prev: "lazy-eager-loading",
  next: "transactions",

  introduction:
    "Spring's cache abstraction lets you add caching to any Spring-managed bean method with a single annotation, " +
    "without coupling your code to a specific cache provider. " +
    "`@EnableCaching` activates the proxy infrastructure; `@Cacheable` stores the return value the first time a method executes " +
    "and returns the cached result on subsequent calls with the same key; `@CacheEvict` removes stale entries; " +
    "`@CachePut` always executes the method and updates the cache. " +
    "The default provider is a simple `ConcurrentHashMap` — swap in EhCache (in-process) or Redis (distributed, TTL-aware) " +
    "by adding the provider's dependency and a `spring.cache.type` property.",

  realWorldAnalogy: {
    title: "Coffee Shop Blackboard",
    body:
      "Imagine a coffee shop where the barista writes today's specials on a blackboard (the cache). " +
      "When a customer asks 'what are today's specials?' the barista reads the blackboard instantly " +
      "instead of walking to the kitchen to ask the chef (@Cacheable — cache hit). " +
      "When the chef updates the menu, the barista erases the blackboard (@CacheEvict — cache eviction). " +
      "If the specials change but you want the board always current, the barista updates it after every chef call (@CachePut). " +
      "Redis is like having a shared blackboard visible to every coffee shop branch in the city — distributed caching."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@EnableCaching and @Cacheable basics",
      explanation:
        "Add `@EnableCaching` to a configuration class to activate the caching proxy. " +
        "Annotate service methods with `@Cacheable(value='cacheName', key='#id')`. " +
        "The SpEL expression in `key` derives the cache key from the method argument.",
      code:
`// Enable caching in your main config
@Configuration
@EnableCaching
public class CacheConfig { }

// Service method — result cached by product id
@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepo;

    @Cacheable(value = "products", key = "#id")
    public Product findById(Long id) {
        // This DB call is skipped on cache hits
        return productRepo.findById(id)
            .orElseThrow(() -> new EntityNotFoundException("Product " + id));
    }

    // Always runs AND updates cache
    @CachePut(value = "products", key = "#product.id")
    public Product update(Product product) {
        return productRepo.save(product);
    }

    // Removes entry from cache on deletion
    @CacheEvict(value = "products", key = "#id")
    public void delete(Long id) {
        productRepo.deleteById(id);
    }

    // Evict entire cache (e.g., after bulk update)
    @CacheEvict(value = "products", allEntries = true)
    public void evictAll() { }
}`
    },
    {
      step: 2,
      title: "Redis as distributed cache provider",
      explanation:
        "Add `spring-boot-starter-data-redis` and set `spring.cache.type=redis`. " +
        "Spring Boot auto-configures `RedisCacheManager`. Use `RedisCacheConfiguration` to customise TTL " +
        "and serialisation (JSON via Jackson instead of Java serialisation).",
      code:
`// pom.xml dependency
// <dependency>
//   <groupId>org.springframework.boot</groupId>
//   <artifactId>spring-boot-starter-data-redis</artifactId>
// </dependency>

# application.properties
spring.cache.type=redis
spring.data.redis.host=localhost
spring.data.redis.port=6379
spring.cache.redis.time-to-live=600000   # 10 minutes in ms

// Fine-grained Redis cache config (optional)
@Configuration
@EnableCaching
public class RedisCacheConfig {

    @Bean
    public RedisCacheConfiguration cacheConfiguration() {
        return RedisCacheConfiguration.defaultCacheConfig()
            .entryTtl(Duration.ofMinutes(10))
            .disableCachingNullValues()
            .serializeValuesWith(
                RedisSerializationContext.SerializationPair.fromSerializer(
                    new GenericJackson2JsonRedisSerializer()
                )
            );
    }

    @Bean
    public RedisCacheManager cacheManager(RedisConnectionFactory factory) {
        return RedisCacheManager.builder(factory)
            .cacheDefaults(cacheConfiguration())
            .build();
    }
}`
    },
    {
      step: 3,
      title: "EhCache for in-process caching",
      explanation:
        "EhCache 3 (JSR-107 / JCache compliant) is ideal when you don't need a separate Redis server. " +
        "Add `spring-boot-starter-cache` and `ehcache` dependencies, set `spring.cache.type=jcache`, " +
        "and provide an `ehcache.xml` configuration file.",
      code:
`// pom.xml
// <dependency>
//   <groupId>org.springframework.boot</groupId>
//   <artifactId>spring-boot-starter-cache</artifactId>
// </dependency>
// <dependency>
//   <groupId>org.ehcache</groupId>
//   <artifactId>ehcache</artifactId>
// </dependency>

# application.properties
spring.cache.type=jcache
spring.cache.jcache.config=classpath:ehcache.xml

// src/main/resources/ehcache.xml
/*
<config xmlns='http://www.ehcache.org/v3'>
  <cache alias="products">
    <expiry>
      <ttl unit="minutes">10</ttl>
    </expiry>
    <heap unit="entries">500</heap>
  </cache>
</config>
*/

// Usage remains identical — @Cacheable / @CacheEvict / @CachePut
@Cacheable(value = "products", key = "#id")
public Product findById(Long id) {
    return productRepo.findById(id).orElseThrow();
}`
    }
  ],

  keyTakeaways: [
    "@EnableCaching activates Spring's caching proxy — without it, caching annotations have no effect.",
    "@Cacheable skips method execution on a cache hit; @CachePut always executes and refreshes the cache.",
    "@CacheEvict removes stale entries — call it on update or delete operations.",
    "Redis suits distributed deployments; EhCache suits single-JVM applications needing TTL and heap control.",
    "Avoid caching mutable shared state without a proper eviction strategy — stale reads are harder to debug than slow reads."
  ],

  practiceQuestions: [
    mcq(
      "caching-mcq-1",
      "What is the difference between @Cacheable and @CachePut in Spring Cache?",
      [
        "@Cacheable always executes the method; @CachePut returns the cached value without executing the method.",
        "@Cacheable returns the cached value without executing the method on a cache hit; @CachePut always executes the method and updates the cache.",
        "@Cacheable evicts the cache after execution; @CachePut populates the cache before execution.",
        "There is no difference — both annotations behave identically."
      ],
      1,
      "@Cacheable is a read-through cache: method is skipped on a hit. @CachePut is a write-through: method always runs and the result is stored, ensuring the cache is always fresh."
    ),
    coding(
      "caching-coding-1",
      "Implement a `UserService` method `getUserById(Long id)` that caches results in a cache named 'users', and a `deleteUser(Long id)` method that evicts the corresponding entry from the cache when a user is deleted.",
`@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    // TODO: Cache the result by user id
    public User getUserById(Long id) {
        return userRepo.findById(id).orElseThrow();
    }

    // TODO: Evict the user from cache on deletion
    public void deleteUser(Long id) {
        userRepo.deleteById(id);
    }
}`,
`@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    @Cacheable(value = "users", key = "#id")
    public User getUserById(Long id) {
        return userRepo.findById(id)
            .orElseThrow(() -> new EntityNotFoundException("User " + id));
    }

    @CacheEvict(value = "users", key = "#id")
    public void deleteUser(Long id) {
        userRepo.deleteById(id);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 4.3 Transactions
// ─────────────────────────────────────────────
const TOPIC_TRANSACTIONS = {
  id: "transactions",
  title: "Transactions & @Transactional",
  courseId: "spring-boot-advanced",
  section: "sba-advanced-jpa",
  prev: "caching",
  next: "criteria-api",

  introduction:
    "A database transaction is a unit of work that either completes entirely or is fully rolled back — " +
    "the ACID guarantees (Atomicity, Consistency, Isolation, Durability) protect your data from partial updates and concurrent corruption. " +
    "Spring's `@Transactional` annotation wraps a method in a transaction boundary: " +
    "a transaction begins before the method runs and commits (or rolls back on unchecked exception) when it returns. " +
    "Two critical axes of configuration are *propagation* — what happens when a transactional method calls another — " +
    "and *isolation* — how much concurrent transactions can see each other's in-progress changes.",

  realWorldAnalogy: {
    title: "Bank Transfer",
    body:
      "A bank transfer between two accounts is the textbook transaction example. " +
      "Debit account A and credit account B must happen atomically — if the credit fails, the debit must be reversed. " +
      "Propagation is like a branch teller (REQUIRED) reusing your already-open transaction session at the counter " +
      "versus a compliance officer (REQUIRES_NEW) who suspends your transaction and opens a completely separate audit log entry. " +
      "Isolation is like privacy screens at ATMs — SERIALIZABLE means only one customer uses the machine at a time; " +
      "READ_COMMITTED means you only see completed transfers, not in-progress ones."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@Transactional — basic usage and rollback rules",
      explanation:
        "By default, Spring rolls back on `RuntimeException` (unchecked) but commits on checked exceptions. " +
        "Use `rollbackFor` to extend rollback to checked exceptions. " +
        "`readOnly = true` is a performance hint for read-only methods — Hibernate skips dirty checking.",
      code:
`@Service
@Transactional          // class-level default: all public methods are transactional
public class OrderService {

    @Autowired private OrderRepository orderRepo;
    @Autowired private InventoryRepository inventoryRepo;

    // Rolls back automatically on RuntimeException
    public void placeOrder(Order order) {
        orderRepo.save(order);
        // If this throws, the order.save() is rolled back
        inventoryRepo.reduceStock(order.getProductId(), order.getQty());
    }

    // Extend rollback to checked exceptions
    @Transactional(rollbackFor = Exception.class)
    public void processPayment(Payment payment) throws PaymentException {
        // rolled back even if PaymentException (checked) is thrown
    }

    // Read-only hint — no dirty checking, faster flush
    @Transactional(readOnly = true)
    public List<Order> getOrdersByCustomer(Long customerId) {
        return orderRepo.findByCustomerId(customerId);
    }
}`
    },
    {
      step: 2,
      title: "Propagation — REQUIRED vs REQUIRES_NEW",
      explanation:
        "`REQUIRED` (default): joins an existing transaction or starts a new one if none exists. " +
        "`REQUIRES_NEW`: always starts a brand-new transaction, suspending any outer transaction. " +
        "Use REQUIRES_NEW for audit logs or notifications that must commit independently of the business transaction.",
      code:
`@Service
public class AuditService {

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void log(String event) {
        // Always commits in its OWN transaction — even if outer tx rolls back
        auditRepo.save(new AuditEntry(event, LocalDateTime.now()));
    }
}

@Service
public class TransferService {

    @Autowired private AccountRepository accountRepo;
    @Autowired private AuditService auditService;

    @Transactional(propagation = Propagation.REQUIRED)
    public void transfer(Long from, Long to, BigDecimal amount) {
        accountRepo.debit(from, amount);
        accountRepo.credit(to, amount);

        // Audit log commits immediately in its own tx regardless of what happens here
        auditService.log("Transfer \${amount} from \${from} to \${to}");
    }
}`
    },
    {
      step: 3,
      title: "Isolation levels",
      explanation:
        "Isolation controls what a transaction can see while another transaction is in progress. " +
        "Higher isolation = fewer anomalies but more locking/contention. " +
        "DEFAULT uses the database's default (usually READ_COMMITTED). " +
        "Use SERIALIZABLE only for critical financial operations where phantom reads are unacceptable.",
      code:
`// Isolation levels from lowest to highest:
// READ_UNCOMMITTED — can read uncommitted changes (dirty reads allowed)
// READ_COMMITTED   — only reads committed changes (no dirty reads; default for most DBs)
// REPEATABLE_READ  — same row read twice gives same result (no non-repeatable reads)
// SERIALIZABLE     — full isolation; transactions execute as if sequential

@Transactional(isolation = Isolation.READ_COMMITTED)
public BigDecimal getBalance(Long accountId) {
    return accountRepo.findById(accountId).map(Account::getBalance).orElseThrow();
}

@Transactional(isolation = Isolation.SERIALIZABLE)
public void reserveSeat(Long flightId, int seatNumber) {
    // No phantom reads — concurrent reservations cannot sneak in
    Seat seat = seatRepo.findByFlightAndNumber(flightId, seatNumber);
    if (seat.isAvailable()) {
        seat.setAvailable(false);
        seatRepo.save(seat);
    }
}

// Timeout — roll back if the transaction takes longer than 30 seconds
@Transactional(timeout = 30, rollbackFor = Exception.class)
public void longRunningBatch() { /* ... */ }`
    }
  ],

  keyTakeaways: [
    "@Transactional on a class applies to all public methods; method-level annotations override the class default.",
    "Spring rolls back on RuntimeException by default — use rollbackFor to include checked exceptions.",
    "REQUIRED joins an existing transaction; REQUIRES_NEW always starts fresh and suspends the outer one.",
    "readOnly = true is a hint that enables performance optimisations in Hibernate — use it on all read methods.",
    "Isolation.SERIALIZABLE gives the strongest guarantees but has the highest locking overhead — use sparingly."
  ],

  practiceQuestions: [
    mcq(
      "transactions-mcq-1",
      "A method annotated with @Transactional(propagation = Propagation.REQUIRES_NEW) is called from inside another @Transactional method. What happens?",
      [
        "The inner method joins the outer transaction and they share the same commit/rollback.",
        "The outer transaction is suspended; the inner method runs in a completely new transaction that commits or rolls back independently.",
        "An exception is thrown because nested @Transactional methods are not allowed.",
        "The inner method runs without any transaction."
      ],
      1,
      "REQUIRES_NEW always suspends the current transaction and starts a brand-new one. If the inner transaction commits but the outer one rolls back, the inner changes are still persisted."
    ),
    coding(
      "transactions-coding-1",
      "Write a `BankTransferService.transfer(Long fromId, Long toId, BigDecimal amount)` method that debits the source account and credits the destination account in a single transaction, rolling back on any exception. Also write an `auditTransfer` helper that logs the transfer in its own independent transaction.",
`@Service
public class BankTransferService {

    @Autowired private AccountRepository accountRepo;
    @Autowired private AuditRepository auditRepo;

    // TODO: wrap in a transaction; rollback on any Exception
    public void transfer(Long fromId, Long toId, BigDecimal amount) throws Exception {
        // debit fromId, credit toId
    }

    // TODO: run in its OWN transaction (independent of transfer)
    public void auditTransfer(Long fromId, Long toId, BigDecimal amount) {
        // save audit record
    }
}`,
`@Service
public class BankTransferService {

    @Autowired private AccountRepository accountRepo;
    @Autowired private AuditRepository auditRepo;

    @Transactional(rollbackFor = Exception.class)
    public void transfer(Long fromId, Long toId, BigDecimal amount) throws Exception {
        Account from = accountRepo.findById(fromId).orElseThrow();
        Account to   = accountRepo.findById(toId).orElseThrow();

        if (from.getBalance().compareTo(amount) < 0) {
            throw new IllegalStateException("Insufficient funds");
        }
        from.setBalance(from.getBalance().subtract(amount));
        to.setBalance(to.getBalance().add(amount));

        accountRepo.save(from);
        accountRepo.save(to);
        auditTransfer(fromId, toId, amount);
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void auditTransfer(Long fromId, Long toId, BigDecimal amount) {
        auditRepo.save(new TransferAudit(fromId, toId, amount, LocalDateTime.now()));
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 4.4 Criteria API
// ─────────────────────────────────────────────
const TOPIC_CRITERIA_API = {
  id: "criteria-api",
  title: "JPA Criteria API & Dynamic Queries",
  courseId: "spring-boot-advanced",
  section: "sba-advanced-jpa",
  prev: "transactions",
  next: "native-queries",

  introduction:
    "The JPA Criteria API provides a type-safe, programmatic way to build queries at runtime. " +
    "Unlike JPQL strings that are validated only at query execution, Criteria queries are validated at compile time " +
    "thanks to the metamodel. This makes them ideal for dynamic search endpoints where the active filters depend on user input. " +
    "`CriteriaBuilder` is the factory for all query components; `CriteriaQuery` describes the SELECT structure; " +
    "`Root` represents the FROM entity; and `Predicate` objects represent individual WHERE conditions that can be " +
    "combined with `and()` / `or()`. Spring Data JPA's `Specification<T>` wraps this in a composable, reusable interface.",

  realWorldAnalogy: {
    title: "Restaurant Order Builder",
    body:
      "Think of the Criteria API as a restaurant's digital order terminal where you compose your meal from individual components. " +
      "The `CriteriaBuilder` is the terminal itself. `CriteriaQuery` is the order slip. " +
      "`Root` is the base dish (say, a burger). Each `Predicate` is a customisation checkbox: 'no onions', 'extra cheese', 'gluten-free bun'. " +
      "You tick only the boxes relevant to this customer — the kitchen (database) receives a fully-formed order with exactly the right filters applied. " +
      "JPQL strings are like phoning in an order where one typo (misspelled column name) only fails when the chef tries to cook it."
  },

  conceptSteps: [
    {
      step: 1,
      title: "CriteriaBuilder and CriteriaQuery basics",
      explanation:
        "Obtain `CriteriaBuilder` from `EntityManager`. Build a `CriteriaQuery<T>`, set a `Root<T>`, " +
        "compose `Predicate` conditions, and execute via `TypedQuery`.",
      code:
`@Repository
public class ProductCriteriaRepository {

    @PersistenceContext
    private EntityManager em;

    public List<Product> findByCriteria(String name, Double maxPrice, String category) {

        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Product> cq = cb.createQuery(Product.class);
        Root<Product> root = cq.from(Product.class);

        List<Predicate> predicates = new ArrayList<>();

        if (name != null && !name.isBlank()) {
            predicates.add(cb.like(cb.lower(root.get("name")),
                                   "%" + name.toLowerCase() + "%"));
        }
        if (maxPrice != null) {
            predicates.add(cb.lessThanOrEqualTo(root.get("price"), maxPrice));
        }
        if (category != null) {
            predicates.add(cb.equal(root.get("category"), category));
        }

        cq.where(cb.and(predicates.toArray(new Predicate[0])));
        cq.orderBy(cb.asc(root.get("name")));

        return em.createQuery(cq).getResultList();
    }
}`
    },
    {
      step: 2,
      title: "Spring Data Specification<T>",
      explanation:
        "`Specification<T>` is Spring Data's thin wrapper over the Criteria API. " +
        "Each `Specification` represents one filter condition and can be combined with `and()`, `or()`, `not()`. " +
        "Your repository must extend `JpaSpecificationExecutor<T>`.",
      code:
`// Repository — extend JpaSpecificationExecutor
public interface ProductRepository
        extends JpaRepository<Product, Long>,
                JpaSpecificationExecutor<Product> { }

// Specifications — one per filter condition
public class ProductSpecs {

    public static Specification<Product> hasName(String name) {
        return (root, query, cb) ->
            name == null ? null :
            cb.like(cb.lower(root.get("name")), "%" + name.toLowerCase() + "%");
    }

    public static Specification<Product> maxPrice(Double price) {
        return (root, query, cb) ->
            price == null ? null :
            cb.lessThanOrEqualTo(root.get("price"), price);
    }

    public static Specification<Product> inCategory(String category) {
        return (root, query, cb) ->
            category == null ? null :
            cb.equal(root.get("category"), category);
    }
}

// Service — compose specifications dynamically
@Service
public class ProductSearchService {

    @Autowired private ProductRepository repo;

    public List<Product> search(String name, Double maxPrice, String category) {
        Specification<Product> spec = Specification
            .where(ProductSpecs.hasName(name))
            .and(ProductSpecs.maxPrice(maxPrice))
            .and(ProductSpecs.inCategory(category));

        return repo.findAll(spec);
    }
}`
    },
    {
      step: 3,
      title: "Joins and subqueries in Criteria API",
      explanation:
        "The Criteria API supports `join()` for associations and `subquery()` for correlated sub-selects. " +
        "Use `Join<X,Y>` to traverse associations and build predicates against related entities.",
      code:
`// Find all orders where the customer city is 'London' and total > 100
public List<Order> findLondonHighValueOrders(double minTotal) {

    CriteriaBuilder cb = em.getCriteriaBuilder();
    CriteriaQuery<Order> cq = cb.createQuery(Order.class);
    Root<Order> order = cq.from(Order.class);

    // JOIN to Customer
    Join<Order, Customer> customer = order.join("customer", JoinType.INNER);

    List<Predicate> predicates = List.of(
        cb.equal(customer.get("city"), "London"),
        cb.greaterThan(order.get("total"), minTotal)
    );

    cq.where(cb.and(predicates.toArray(new Predicate[0])));
    cq.orderBy(cb.desc(order.get("total")));

    return em.createQuery(cq)
             .setMaxResults(50)
             .getResultList();
}`
    }
  ],

  keyTakeaways: [
    "The Criteria API is type-safe and compile-time validated — ideal for dynamic search queries with optional filters.",
    "CriteriaBuilder is the factory; CriteriaQuery is the shape; Root is the entity; Predicate is each WHERE condition.",
    "Spring Data's Specification<T> wraps Criteria API predicates into composable, reusable objects.",
    "Null-safe Specifications (return null for absent parameters) are automatically ignored by Spring Data.",
    "For simple static queries, prefer JPQL; for dynamic multi-filter search, prefer Specification."
  ],

  practiceQuestions: [
    mcq(
      "criteria-api-mcq-1",
      "What must a Spring Data JPA repository extend to support Specification-based queries?",
      [
        "CriteriaRepository<T>",
        "JpaSpecificationExecutor<T>",
        "SpecificationRepository<T>",
        "CriteriaQueryExecutor<T>"
      ],
      1,
      "To use findAll(Specification<T> spec) and related methods, the repository must extend JpaSpecificationExecutor<T> in addition to JpaRepository<T, ID>."
    ),
    coding(
      "criteria-api-coding-1",
      "Write a Spring Data `Specification<Employee>` that filters employees by department name (if provided) and minimum salary (if provided). Both parameters are optional — if null, that filter should be skipped.",
`public class EmployeeSpecs {

    // TODO: Specification that filters by department name (optional)
    public static Specification<Employee> inDepartment(String department) {
        // return null when department is null (no filter applied)
    }

    // TODO: Specification that filters by minimum salary (optional)
    public static Specification<Employee> minSalary(Double salary) {
        // return null when salary is null
    }
}`,
`public class EmployeeSpecs {

    public static Specification<Employee> inDepartment(String department) {
        return (root, query, cb) ->
            department == null ? null :
            cb.equal(root.get("department"), department);
    }

    public static Specification<Employee> minSalary(Double salary) {
        return (root, query, cb) ->
            salary == null ? null :
            cb.greaterThanOrEqualTo(root.get("salary"), salary);
    }
}

// Usage in service:
// Specification<Employee> spec = Specification
//     .where(EmployeeSpecs.inDepartment(dept))
//     .and(EmployeeSpecs.minSalary(minSalary));
// employeeRepo.findAll(spec);`
    )
  ]
};

// ─────────────────────────────────────────────
// 4.5 Native Queries
// ─────────────────────────────────────────────
const TOPIC_NATIVE_QUERIES = {
  id: "native-queries",
  title: "Native Queries with @Query",
  courseId: "spring-boot-advanced",
  section: "sba-advanced-jpa",
  prev: "criteria-api",
  next: "kafka-basics",

  introduction:
    "While JPQL works against your entity model, native queries let you write raw SQL specific to your database. " +
    "Use `@Query(value = '...', nativeQuery = true)` in a Spring Data repository to run any SQL your database supports — " +
    "window functions, CTEs, database-specific functions, EXPLAIN hints, and so on. " +
    "Native queries bypass the JPA abstraction, so the result can be mapped to entities, projections (interfaces), " +
    "or `List<Object[]>`. They're the right choice when JPQL or Criteria API cannot express the query efficiently, " +
    "but they couple your code to the underlying database dialect.",

  realWorldAnalogy: {
    title: "Speaking Directly to the Chef",
    body:
      "Ordering via a standardised menu (JPQL) is convenient but limits you to what the menu offers. " +
      "Calling the chef directly in their native language and describing exactly what you want — including " +
      "a special preparation technique only that kitchen knows — is the equivalent of a native query. " +
      "You get precisely what you asked for, but you can no longer swap restaurants (databases) without " +
      "rewriting your order. The maître d' (Spring Data) still takes your written order and delivers the result, " +
      "but the kitchen conversation bypasses the standard menu system."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@Query with nativeQuery = true",
      explanation:
        "Add `nativeQuery = true` to `@Query` to pass SQL directly to the database. " +
        "Named parameters use `:name` syntax paired with `@Param`. " +
        "The result can be a list of entity instances, a projection interface, or raw `Object[]`.",
      code:
`public interface OrderRepository extends JpaRepository<Order, Long> {

    // Named parameter — returns mapped entities
    @Query(value = "SELECT * FROM orders WHERE customer_id = :customerId AND status = :status",
           nativeQuery = true)
    List<Order> findByCustomerAndStatus(@Param("customerId") Long customerId,
                                        @Param("status") String status);

    // Aggregation — returns a single value
    @Query(value = "SELECT SUM(total_amount) FROM orders WHERE YEAR(created_at) = :year",
           nativeQuery = true)
    BigDecimal totalRevenueForYear(@Param("year") int year);

    // Window function (not expressible in JPQL)
    @Query(value = """
        SELECT id, customer_id, total_amount,
               RANK() OVER (PARTITION BY customer_id ORDER BY total_amount DESC) AS rnk
        FROM orders
        WHERE rnk <= 3
        """,
           nativeQuery = true)
    List<Object[]> topThreeOrdersPerCustomer();
}`
    },
    {
      step: 2,
      title: "Projections — interface-based result mapping",
      explanation:
        "Instead of mapping to a full entity or raw Object[], declare a projection interface. " +
        "Spring Data maps each column to the matching getter — a clean alternative to full entity hydration " +
        "when you only need a subset of columns.",
      code:
`// Projection interface — getter names must match column aliases in the SQL
public interface OrderSummary {
    Long getId();
    String getCustomerName();
    BigDecimal getTotalAmount();
    String getStatus();
}

public interface OrderRepository extends JpaRepository<Order, Long> {

    @Query(value = """
        SELECT o.id,
               c.name   AS customerName,
               o.total_amount AS totalAmount,
               o.status
          FROM orders o
          JOIN customers c ON c.id = o.customer_id
         WHERE o.created_at >= :since
        """,
           nativeQuery = true)
    List<OrderSummary> findSummariesSince(@Param("since") LocalDate since);
}

// Usage
List<OrderSummary> summaries = orderRepo.findSummariesSince(LocalDate.now().minusDays(30));
summaries.forEach(s -> System.out.println(s.getCustomerName() + ": " + s.getTotalAmount()));`
    },
    {
      step: 3,
      title: "Native queries with pagination and modifying queries",
      explanation:
        "Pass a `Pageable` argument to get paginated native query results — Spring Data handles the COUNT query automatically " +
        "if you provide a `countQuery`. For INSERT/UPDATE/DELETE, annotate with `@Modifying` and ensure the method is " +
        "called inside a transaction.",
      code:
`public interface ProductRepository extends JpaRepository<Product, Long> {

    // Paginated native query — countQuery required for Page<T>
    @Query(value = "SELECT * FROM products WHERE category = :cat ORDER BY price ASC",
           countQuery = "SELECT COUNT(*) FROM products WHERE category = :cat",
           nativeQuery = true)
    Page<Product> findByCategoryPaged(@Param("cat") String category, Pageable pageable);

    // Modifying native query — bulk update, must be @Transactional
    @Modifying
    @Transactional
    @Query(value = "UPDATE products SET price = price * :factor WHERE category = :cat",
           nativeQuery = true)
    int applyPriceIncrease(@Param("factor") double factor, @Param("cat") String category);

    // Bulk delete
    @Modifying
    @Transactional
    @Query(value = "DELETE FROM products WHERE stock = 0 AND last_updated < :cutoff",
           nativeQuery = true)
    int deleteDiscontinued(@Param("cutoff") LocalDate cutoff);
}`
    }
  ],

  keyTakeaways: [
    "nativeQuery = true passes raw SQL to the database — use it when JPQL cannot express the required query.",
    "Named parameters (:name) work the same way as in JPQL — pair with @Param on method arguments.",
    "Projection interfaces map column aliases to getter names, avoiding full entity hydration.",
    "@Modifying is required for INSERT/UPDATE/DELETE native queries; always call them within a transaction.",
    "Native queries are database-specific — test against your target database and document the dialect dependency."
  ],

  practiceQuestions: [
    mcq(
      "native-queries-mcq-1",
      "Which combination of annotations is required to execute a native UPDATE query in a Spring Data repository?",
      [
        "@Query(nativeQuery = true) only",
        "@Query(nativeQuery = true) and @Modifying",
        "@NativeQuery and @Transactional",
        "@Modifying only"
      ],
      1,
      "@Query(nativeQuery=true) provides the SQL and marks it as a native query. @Modifying tells Spring Data the query mutates data (not a SELECT). A transaction is also needed, provided either by @Transactional on the method or the calling service."
    ),
    coding(
      "native-queries-coding-1",
      "Write a Spring Data repository method using a native query that returns the top 5 best-selling products (by total quantity sold) as a projection interface `BestSeller` with getters `getProductName()` and `getTotalSold()`.",
`public interface BestSeller {
    // TODO: declare projection getters
}

public interface SalesRepository extends JpaRepository<Sale, Long> {
    // TODO: native query to get top 5 best-selling products
}`,
`public interface BestSeller {
    String getProductName();
    Long getTotalSold();
}

public interface SalesRepository extends JpaRepository<Sale, Long> {

    @Query(value = """
        SELECT p.name AS productName,
               SUM(s.quantity) AS totalSold
          FROM sales s
          JOIN products p ON p.id = s.product_id
         GROUP BY p.id, p.name
         ORDER BY totalSold DESC
         LIMIT 5
        """,
           nativeQuery = true)
    List<BestSeller> findTop5BestSellers();
}`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 5 — Messaging
// ─────────────────────────────────────────────

// 5.1 Kafka Basics
// ─────────────────────────────────────────────
const TOPIC_KAFKA_BASICS = {
  id: "kafka-basics",
  title: "Apache Kafka with Spring Boot",
  courseId: "spring-boot-advanced",
  section: "sba-messaging",
  prev: "native-queries",
  next: "rabbitmq-basics",

  introduction:
    "Apache Kafka is a distributed, fault-tolerant event streaming platform designed for high-throughput, low-latency messaging. " +
    "Producers publish records to topics; consumers read from topics independently — a decoupled, asynchronous communication model. " +
    "Spring Boot's `spring-kafka` library wraps the Kafka client with auto-configuration: " +
    "`KafkaTemplate` for publishing, `@KafkaListener` for consuming, and `ProducerFactory` / `ConsumerFactory` beans " +
    "for connection management. Error handling is first-class — `@RetryableTopic` adds automatic retry with dead-letter topics.",

  realWorldAnalogy: {
    title: "Newspaper Publishing",
    body:
      "Kafka is like a newspaper publishing system. The newspaper company (producer) prints and distributes papers to newsstands (topics/partitions). " +
      "Different readers (consumer groups) subscribe independently — one reads the sports section, another reads finance, " +
      "without interfering with each other. Old papers (records) remain on the newsstand for a configured retention period " +
      "so a new subscriber can catch up from yesterday's edition. The newsstand never pushes papers to readers — " +
      "each reader comes to collect at their own pace (consumer-pull model). " +
      "Dead-letter topics are like a 'undeliverable mail' bin for papers that couldn't be processed."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Producer — KafkaTemplate and ProducerFactory",
      explanation:
        "`KafkaTemplate<K,V>` is the primary sending abstraction. Its `send()` method returns a `CompletableFuture<SendResult>`. " +
        "Spring Boot auto-configures `KafkaTemplate` when `spring.kafka.bootstrap-servers` is set. " +
        "For custom serialisation or additional properties, declare your own `ProducerFactory` bean.",
      code:
`# application.properties
spring.kafka.bootstrap-servers=localhost:9092
spring.kafka.producer.key-serializer=org.apache.kafka.common.serialization.StringSerializer
spring.kafka.producer.value-serializer=org.springframework.kafka.support.serializer.JsonSerializer

// Producer service
@Service
public class OrderEventProducer {

    private final KafkaTemplate<String, OrderEvent> kafkaTemplate;
    private static final String TOPIC = "order-events";

    public OrderEventProducer(KafkaTemplate<String, OrderEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishOrderCreated(Order order) {
        OrderEvent event = new OrderEvent(order.getId(), "CREATED", order.getTotal());

        kafkaTemplate.send(TOPIC, order.getId().toString(), event)
            .whenComplete((result, ex) -> {
                if (ex != null) {
                    log.error("Failed to send order event: {}", ex.getMessage());
                } else {
                    log.info("Order event sent to partition {} offset {}",
                        result.getRecordMetadata().partition(),
                        result.getRecordMetadata().offset());
                }
            });
    }
}

// Custom ProducerFactory (when auto-config is not enough)
@Bean
public ProducerFactory<String, OrderEvent> producerFactory() {
    Map<String, Object> config = new HashMap<>();
    config.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, "localhost:9092");
    config.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
    config.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, JsonSerializer.class);
    config.put(ProducerConfig.ACKS_CONFIG, "all");           // strongest durability
    config.put(ProducerConfig.RETRIES_CONFIG, 3);
    return new DefaultKafkaProducerFactory<>(config);
}`
    },
    {
      step: 2,
      title: "Consumer — @KafkaListener and ConsumerFactory",
      explanation:
        "`@KafkaListener` marks a method as a Kafka consumer. Each listener belongs to a `groupId`. " +
        "Enable Kafka on your application with `@EnableKafka`. " +
        "The framework handles offset commits and deserialisation automatically.",
      code:
`# application.properties (consumer side)
spring.kafka.consumer.group-id=order-service
spring.kafka.consumer.auto-offset-reset=earliest
spring.kafka.consumer.key-deserializer=org.apache.kafka.common.serialization.StringDeserializer
spring.kafka.consumer.value-deserializer=org.springframework.kafka.support.serializer.JsonDeserializer
spring.kafka.consumer.properties.spring.json.trusted.packages=com.example.events

@SpringBootApplication
@EnableKafka
public class OrderApplication { }

// Consumer
@Component
public class OrderEventConsumer {

    @KafkaListener(topics = "order-events", groupId = "order-service",
                   containerFactory = "kafkaListenerContainerFactory")
    public void handleOrderEvent(OrderEvent event,
                                 @Header(KafkaHeaders.RECEIVED_PARTITION) int partition,
                                 @Header(KafkaHeaders.OFFSET) long offset) {
        log.info("Received event {} from partition {} offset {}", event, partition, offset);
        processOrder(event);
    }

    // Batch consumer — process multiple records at once
    @KafkaListener(topics = "order-events", groupId = "batch-processor",
                   batch = "true")
    public void handleBatch(List<OrderEvent> events) {
        log.info("Processing batch of {} events", events.size());
        events.forEach(this::processOrder);
    }
}`
    },
    {
      step: 3,
      title: "Error handling — @RetryableTopic and dead-letter topics",
      explanation:
        "`@RetryableTopic` configures automatic retry with exponential back-off. " +
        "Failed records are sent to retry topics (`topic-name-retry-0`, `-retry-1`, etc.) " +
        "and ultimately to a dead-letter topic (`topic-name-dlt`) if all retries are exhausted. " +
        "A `@DltHandler` method processes dead-letter records for manual inspection.",
      code:
`@Component
public class ResilientOrderConsumer {

    @RetryableTopic(
        attempts = "4",                         // 1 original + 3 retries
        backoff = @Backoff(delay = 1000, multiplier = 2.0),  // 1s, 2s, 4s
        exclude = {ValidationException.class},  // don't retry validation errors
        dltStrategy = DltStrategy.FAIL_ON_ERROR
    )
    @KafkaListener(topics = "order-events", groupId = "resilient-processor")
    public void handleOrder(OrderEvent event) {
        if (event.getTotal() == null) {
            throw new ValidationException("Missing total");  // goes to DLT immediately
        }
        orderService.process(event);   // any RuntimeException triggers retry
    }

    // Dead-letter handler — called when all retries are exhausted
    @DltHandler
    public void handleDlt(OrderEvent event,
                          @Header(KafkaHeaders.RECEIVED_TOPIC) String topic) {
        log.error("DLT received from {}: {}", topic, event);
        alertingService.notifyTeam("Unprocessable Kafka event", event);
    }
}`
    }
  ],

  keyTakeaways: [
    "KafkaTemplate.send() is asynchronous — use whenComplete() to handle success and failure callbacks.",
    "@KafkaListener binds a method to a topic/group; @EnableKafka activates the listener container infrastructure.",
    "ProducerFactory and ConsumerFactory beans are auto-configured from application.properties — override only when needed.",
    "@RetryableTopic adds automatic retry with back-off and dead-letter routing without boilerplate.",
    "Use groupId to ensure each consumer group processes every message independently from other groups."
  ],

  practiceQuestions: [
    mcq(
      "kafka-basics-mcq-1",
      "What is the role of a consumer group in Apache Kafka?",
      [
        "It batches messages together before sending to the broker.",
        "It allows multiple producer instances to share the same topic partition.",
        "It allows multiple consumer instances to divide topic partitions among themselves, ensuring each message is processed once within the group.",
        "It encrypts messages between the producer and the broker."
      ],
      2,
      "A consumer group is a set of consumers that cooperatively consume a topic. Kafka assigns each partition to exactly one consumer in the group at a time, so messages are load-balanced. Different consumer groups each receive all messages independently."
    ),
    coding(
      "kafka-basics-coding-1",
      "Write a Spring Boot Kafka producer service that sends a `UserRegisteredEvent` (with fields `userId` and `email`) to the topic `'user-events'`, using the user's ID as the message key. Include proper success/failure logging.",
`@Service
public class UserEventProducer {

    // TODO: inject KafkaTemplate
    // TODO: implement publishUserRegistered(Long userId, String email)
}`,
`@Service
@Slf4j
public class UserEventProducer {

    private final KafkaTemplate<String, UserRegisteredEvent> kafkaTemplate;
    private static final String TOPIC = "user-events";

    public UserEventProducer(KafkaTemplate<String, UserRegisteredEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishUserRegistered(Long userId, String email) {
        UserRegisteredEvent event = new UserRegisteredEvent(userId, email);

        kafkaTemplate.send(TOPIC, userId.toString(), event)
            .whenComplete((result, ex) -> {
                if (ex != null) {
                    log.error("Failed to publish UserRegisteredEvent for userId={}: {}",
                              userId, ex.getMessage());
                } else {
                    log.info("UserRegisteredEvent published for userId={} to partition={} offset={}",
                             userId,
                             result.getRecordMetadata().partition(),
                             result.getRecordMetadata().offset());
                }
            });
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5.2 RabbitMQ Basics
// ─────────────────────────────────────────────
const TOPIC_RABBITMQ_BASICS = {
  id: "rabbitmq-basics",
  title: "RabbitMQ with Spring Boot",
  courseId: "spring-boot-advanced",
  section: "sba-messaging",
  prev: "kafka-basics",
  next: "event-driven-arch",

  introduction:
    "RabbitMQ is a traditional message broker that implements the AMQP protocol. " +
    "Unlike Kafka (log-based streaming), RabbitMQ uses a push-based routing model: " +
    "producers send messages to exchanges, exchanges route them to queues based on binding rules, " +
    "and consumers receive messages from queues. " +
    "Spring Boot's `spring-boot-starter-amqp` auto-configures `RabbitTemplate` for sending " +
    "and `@RabbitListener` for consuming. You declare exchanges, queues, and bindings as `@Bean` definitions. " +
    "RabbitMQ excels at task queues, RPC patterns, and fine-grained routing — Kafka excels at high-throughput event streaming.",

  realWorldAnalogy: {
    title: "Post Office Sorting Centre",
    body:
      "RabbitMQ is a post office sorting centre. Producers are senders who drop parcels (messages) at the counter. " +
      "The exchange is the sorting machine that reads the address label (routing key) and directs each parcel to the correct conveyor belt (queue). " +
      "A direct exchange routes to an exact queue name; a topic exchange uses wildcard patterns (order.* matches order.created and order.shipped); " +
      "a fanout exchange delivers a copy to every queue — like a broadcast circular. " +
      "Consumers are delivery vans waiting at the end of each belt. " +
      "Message acknowledgment (ack) is the driver signing the delivery receipt — unacknowledged parcels return to the belt for another attempt."
  },

  conceptSteps: [
    {
      step: 1,
      title: "RabbitTemplate — sending messages",
      explanation:
        "`RabbitTemplate` is auto-configured from `spring.rabbitmq.*` properties. " +
        "`convertAndSend(exchange, routingKey, message)` serialises the payload with Jackson2JsonMessageConverter " +
        "(if configured) and publishes to the broker.",
      code:
`# application.properties
spring.rabbitmq.host=localhost
spring.rabbitmq.port=5672
spring.rabbitmq.username=guest
spring.rabbitmq.password=guest

@Service
public class NotificationProducer {

    private final RabbitTemplate rabbitTemplate;
    private static final String EXCHANGE = "notification.exchange";

    public NotificationProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void sendEmailNotification(EmailNotification notification) {
        rabbitTemplate.convertAndSend(EXCHANGE, "notification.email", notification);
        log.info("Email notification sent: {}", notification);
    }

    public void sendSmsNotification(SmsNotification notification) {
        rabbitTemplate.convertAndSend(EXCHANGE, "notification.sms", notification);
    }

    // RPC-style — send and wait for reply
    public String sendAndReceive(String request) {
        return (String) rabbitTemplate.convertSendAndReceive(
            EXCHANGE, "rpc.queue", request);
    }
}`
    },
    {
      step: 2,
      title: "Queue, Exchange, and Binding @Bean declarations",
      explanation:
        "Declare RabbitMQ topology as Spring beans — Spring AMQP creates them on the broker if they don't exist. " +
        "`TopicExchange` with `#` and `*` wildcards allows flexible routing. " +
        "A `Binding` connects a queue to an exchange with a routing key pattern.",
      code:
`@Configuration
public class RabbitMQConfig {

    public static final String NOTIFICATION_QUEUE_EMAIL = "notification.queue.email";
    public static final String NOTIFICATION_QUEUE_SMS   = "notification.queue.sms";
    public static final String NOTIFICATION_EXCHANGE    = "notification.exchange";

    @Bean
    public Queue emailQueue() {
        return QueueBuilder.durable(NOTIFICATION_QUEUE_EMAIL)
            .withArgument("x-dead-letter-exchange", "notification.dlx")
            .build();
    }

    @Bean
    public Queue smsQueue() {
        return new Queue(NOTIFICATION_QUEUE_SMS, true); // durable
    }

    @Bean
    public TopicExchange notificationExchange() {
        return new TopicExchange(NOTIFICATION_EXCHANGE);
    }

    // Bind email queue to routing key "notification.email"
    @Bean
    public Binding emailBinding(Queue emailQueue, TopicExchange notificationExchange) {
        return BindingBuilder.bind(emailQueue)
                             .to(notificationExchange)
                             .with("notification.email");
    }

    // Bind SMS queue to routing key "notification.sms"
    @Bean
    public Binding smsBinding(Queue smsQueue, TopicExchange notificationExchange) {
        return BindingBuilder.bind(smsQueue)
                             .to(notificationExchange)
                             .with("notification.sms");
    }

    // JSON message converter — replaces default Java serialisation
    @Bean
    public MessageConverter jsonMessageConverter() {
        return new Jackson2JsonMessageConverter();
    }
}`
    },
    {
      step: 3,
      title: "@RabbitListener and message acknowledgment",
      explanation:
        "`@RabbitListener(queues = '...')` marks a method as a RabbitMQ consumer. " +
        "Set `AcknowledgeMode.MANUAL` in the listener container factory to control when the broker marks a message as delivered. " +
        "A manually acknowledged message not ack'd within the timeout is re-queued.",
      code:
`@Component
public class NotificationConsumer {

    // Auto-ack (default) — message acked when method returns normally
    @RabbitListener(queues = RabbitMQConfig.NOTIFICATION_QUEUE_EMAIL)
    public void handleEmailNotification(EmailNotification notification) {
        log.info("Processing email notification for: {}", notification.getTo());
        emailService.send(notification);
    }

    // Manual acknowledgment — full control over ack/nack
    @RabbitListener(queues = RabbitMQConfig.NOTIFICATION_QUEUE_SMS,
                    ackMode = "MANUAL")
    public void handleSmsNotification(SmsNotification notification,
                                      Channel channel,
                                      @Header(AmqpHeaders.DELIVERY_TAG) long deliveryTag) {
        try {
            smsGateway.send(notification);
            channel.basicAck(deliveryTag, false);   // acknowledge — remove from queue
            log.info("SMS sent and acked: {}", notification);
        } catch (SmsSendException e) {
            // nack with requeue=true — message returns to queue for retry
            channel.basicNack(deliveryTag, false, true);
            log.error("SMS failed, re-queued: {}", e.getMessage());
        }
    }
}`
    }
  ],

  keyTakeaways: [
    "RabbitMQ uses exchanges + routing keys + queues — producers never write directly to queues.",
    "TopicExchange with wildcard routing keys (* = one word, # = zero or more) enables flexible message routing.",
    "Declare Queue, Exchange, and Binding as @Bean — Spring AMQP idempotently creates them on startup.",
    "Auto-ack is convenient; manual ack gives control over retry and failure handling.",
    "Jackson2JsonMessageConverter should replace the default Java serialiser for cross-language compatibility."
  ],

  practiceQuestions: [
    mcq(
      "rabbitmq-basics-mcq-1",
      "What is the correct order of components in RabbitMQ's message routing path?",
      [
        "Producer → Queue → Exchange → Consumer",
        "Producer → Exchange → Queue → Consumer",
        "Producer → Queue → Binding → Consumer",
        "Producer → Binding → Exchange → Consumer"
      ],
      1,
      "Producers send to exchanges. Exchanges route to queues based on bindings and routing keys. Consumers read from queues. Bindings are the rules that connect exchanges to queues — they are not a runtime hop."
    ),
    coding(
      "rabbitmq-basics-coding-1",
      "Declare a RabbitMQ `FanoutExchange` named `'broadcast.exchange'` and two durable queues `'service-a.queue'` and `'service-b.queue'`, each bound to the fanout exchange so that every message is delivered to both queues.",
`@Configuration
public class FanoutConfig {

    // TODO: declare fanout exchange
    // TODO: declare service-a queue
    // TODO: declare service-b queue
    // TODO: bind both queues to the fanout exchange
}`,
`@Configuration
public class FanoutConfig {

    @Bean
    public FanoutExchange broadcastExchange() {
        return new FanoutExchange("broadcast.exchange");
    }

    @Bean
    public Queue serviceAQueue() {
        return new Queue("service-a.queue", true);
    }

    @Bean
    public Queue serviceBQueue() {
        return new Queue("service-b.queue", true);
    }

    @Bean
    public Binding serviceABinding(Queue serviceAQueue, FanoutExchange broadcastExchange) {
        return BindingBuilder.bind(serviceAQueue).to(broadcastExchange);
    }

    @Bean
    public Binding serviceBBinding(Queue serviceBQueue, FanoutExchange broadcastExchange) {
        return BindingBuilder.bind(serviceBQueue).to(broadcastExchange);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 5.3 Event-Driven Architecture
// ─────────────────────────────────────────────
const TOPIC_EVENT_DRIVEN_ARCH = {
  id: "event-driven-arch",
  title: "Event-Driven Architecture in Spring",
  courseId: "spring-boot-advanced",
  section: "sba-messaging",
  prev: "rabbitmq-basics",
  next: "dockerizing-spring-boot",

  introduction:
    "Spring's application event system provides an in-process, synchronous pub/sub mechanism that decouples components " +
    "within a single JVM without an external broker. " +
    "`ApplicationEventPublisher.publishEvent()` dispatches an event to all registered listeners. " +
    "`@EventListener` registers a method as a listener for a specific event type. " +
    "`@TransactionalEventListener` delays event processing until after the current transaction commits — " +
    "essential for post-commit side-effects like sending emails or updating read models. " +
    "`@Async` combined with `@EventListener` offloads processing to a thread pool, " +
    "returning a `CompletableFuture` for non-blocking reactive patterns.",

  realWorldAnalogy: {
    title: "Office Intercom System",
    body:
      "Spring's event system is like an office intercom. When the receptionist (publisher) announces " +
      "'A package has arrived' over the intercom (publishEvent), every employee (listener) who is tuned in " +
      "and cares about package arrivals acts independently — the mailroom logs it, the accountant checks the invoice, " +
      "the recipient heads downstairs. The receptionist doesn't know or care who responds. " +
      "@TransactionalEventListener is like a rule that says 'only broadcast the announcement after the paperwork is signed' — " +
      "ensuring downstream actions happen only when the business transaction is safely committed. " +
      "@Async listeners are employees who walk away to handle the task on their own time without holding up the intercom."
  },

  conceptSteps: [
    {
      step: 1,
      title: "ApplicationEventPublisher and @EventListener",
      explanation:
        "Create a plain POJO event class, inject `ApplicationEventPublisher`, call `publishEvent()`. " +
        "Any Spring bean method annotated with `@EventListener` and matching the event type is invoked synchronously.",
      code:
`// 1. Event POJO (extends ApplicationEvent or plain POJO — both work since Spring 4.2)
public class UserRegisteredEvent {
    private final Long userId;
    private final String email;
    // constructor, getters
}

// 2. Publisher — inject ApplicationEventPublisher
@Service
public class UserService {

    @Autowired private UserRepository userRepo;
    @Autowired private ApplicationEventPublisher eventPublisher;

    @Transactional
    public User registerUser(UserRegistrationRequest request) {
        User user = userRepo.save(new User(request.getUsername(), request.getEmail()));
        // Publish event — all @EventListeners are called synchronously here
        eventPublisher.publishEvent(new UserRegisteredEvent(user.getId(), user.getEmail()));
        return user;
    }
}

// 3. Listener — receives the event
@Component
public class WelcomeEmailListener {

    @EventListener
    public void onUserRegistered(UserRegisteredEvent event) {
        log.info("Sending welcome email to {}", event.getEmail());
        emailService.sendWelcome(event.getEmail());
    }
}

// Conditional listener — process only certain events
@EventListener(condition = "#event.email.endsWith('company.com')")
public void onInternalUser(UserRegisteredEvent event) {
    slackNotifier.notifyHrTeam(event);
}`
    },
    {
      step: 2,
      title: "@TransactionalEventListener — post-commit events",
      explanation:
        "`@TransactionalEventListener` binds the listener to a transaction phase. " +
        "The default phase is `AFTER_COMMIT` — the listener runs only if the publishing transaction committed successfully. " +
        "This prevents sending emails or pushing notifications when the database operation rolls back.",
      code:
`@Component
public class PostCommitEventHandlers {

    // Runs AFTER the transaction that published the event commits
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void sendWelcomeEmailAfterCommit(UserRegisteredEvent event) {
        // Safe to send email — user is guaranteed to be in the DB
        emailService.sendWelcome(event.getEmail());
        log.info("Welcome email sent post-commit for userId={}", event.getUserId());
    }

    // Runs AFTER rollback — e.g., notify ops team of a failed transaction
    @TransactionalEventListener(phase = TransactionPhase.AFTER_ROLLBACK)
    public void handleRegistrationFailure(UserRegisteredEvent event) {
        log.error("User registration failed (rolled back) for userId={}", event.getUserId());
        alertingService.notifyOps("Registration failure", event);
    }

    // BEFORE_COMMIT — runs just before commit (rare use: final validation)
    @TransactionalEventListener(phase = TransactionPhase.BEFORE_COMMIT)
    public void auditBeforeCommit(UserRegisteredEvent event) {
        auditLog.record("REGISTER", event.getUserId());
    }
}`
    },
    {
      step: 3,
      title: "@Async events and CompletableFuture",
      explanation:
        "Annotate a listener with `@Async` to execute it on a separate thread from Spring's task executor. " +
        "Enable async support with `@EnableAsync`. " +
        "Return `CompletableFuture<Void>` from the listener to participate in reactive pipelines.",
      code:
`@SpringBootApplication
@EnableAsync
public class Application { }

// Configure the thread pool for async listeners
@Configuration
@EnableAsync
public class AsyncConfig implements AsyncConfigurer {

    @Override
    public Executor getAsyncExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);
        executor.setMaxPoolSize(20);
        executor.setQueueCapacity(100);
        executor.setThreadNamePrefix("event-async-");
        executor.initialize();
        return executor;
    }
}

@Component
public class AsyncEventListeners {

    // Non-blocking — returns immediately; email sent on a pooled thread
    @Async
    @EventListener
    public CompletableFuture<Void> sendEmailAsync(UserRegisteredEvent event) {
        return CompletableFuture.runAsync(() -> {
            emailService.sendWelcome(event.getEmail());
            log.info("Async welcome email sent for userId={}", event.getUserId());
        });
    }

    // Combining @Async + @TransactionalEventListener
    @Async
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void notifyAnalyticsAsync(UserRegisteredEvent event) {
        analyticsService.trackSignup(event.getUserId(), event.getEmail());
    }
}`
    }
  ],

  keyTakeaways: [
    "ApplicationEventPublisher decouples publisher from listener — the publisher doesn't know who is listening.",
    "@EventListener is synchronous by default — the publisher waits for all listeners to complete.",
    "@TransactionalEventListener(phase=AFTER_COMMIT) ensures side-effects only happen after a successful DB commit.",
    "@Async + @EventListener offloads heavy listener work to a thread pool, keeping the main thread responsive.",
    "Spring events are in-process only — for cross-service events, use Kafka or RabbitMQ."
  ],

  practiceQuestions: [
    mcq(
      "event-driven-arch-mcq-1",
      "Why should you use @TransactionalEventListener instead of @EventListener when sending an email after saving an entity?",
      [
        "@TransactionalEventListener is faster because it uses a dedicated thread pool.",
        "@EventListener fires before the transaction commits, so the entity may not yet be in the database when the email is sent, or may be rolled back afterwards.",
        "@EventListener does not support POJO events — only ApplicationEvent subclasses.",
        "@TransactionalEventListener automatically retries failed email delivery."
      ],
      1,
      "@EventListener fires synchronously during the transaction — if a rollback occurs after the listener runs, the email has already been sent for a user that doesn't exist. @TransactionalEventListener(phase=AFTER_COMMIT) only fires after the transaction successfully commits."
    ),
    coding(
      "event-driven-arch-coding-1",
      "Write an `OrderCompletedEvent` POJO and an async event listener `InventoryUpdateListener` that listens for `OrderCompletedEvent` after the transaction commits and calls `inventoryService.decreaseStock(orderId)` asynchronously.",
`public class OrderCompletedEvent {
    // TODO: add orderId field, constructor, getter
}

@Component
public class InventoryUpdateListener {

    @Autowired
    private InventoryService inventoryService;

    // TODO: listen for OrderCompletedEvent after transaction commits, run asynchronously
    public void onOrderCompleted(OrderCompletedEvent event) {
    }
}`,
`public class OrderCompletedEvent {
    private final Long orderId;

    public OrderCompletedEvent(Long orderId) {
        this.orderId = orderId;
    }

    public Long getOrderId() { return orderId; }
}

@Component
public class InventoryUpdateListener {

    @Autowired
    private InventoryService inventoryService;

    @Async
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public CompletableFuture<Void> onOrderCompleted(OrderCompletedEvent event) {
        return CompletableFuture.runAsync(() -> {
            log.info("Decreasing stock for orderId={}", event.getOrderId());
            inventoryService.decreaseStock(event.getOrderId());
        });
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Registry export
// ─────────────────────────────────────────────
export const SB_ADV_PART2A = {
  "spring-boot-advanced::sba-advanced-jpa::lazy-eager-loading": TOPIC_LAZY_EAGER,
  "spring-boot-advanced::sba-advanced-jpa::caching": TOPIC_CACHING,
  "spring-boot-advanced::sba-advanced-jpa::transactions": TOPIC_TRANSACTIONS,
  "spring-boot-advanced::sba-advanced-jpa::criteria-api": TOPIC_CRITERIA_API,
  "spring-boot-advanced::sba-advanced-jpa::native-queries": TOPIC_NATIVE_QUERIES,
  "spring-boot-advanced::sba-messaging::kafka-basics": TOPIC_KAFKA_BASICS,
  "spring-boot-advanced::sba-messaging::rabbitmq-basics": TOPIC_RABBITMQ_BASICS,
  "spring-boot-advanced::sba-messaging::event-driven-arch": TOPIC_EVENT_DRIVEN_ARCH,
};
