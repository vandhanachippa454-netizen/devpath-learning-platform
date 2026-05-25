// topicsSpringBootCore_part2a.js — Spring Boot Core: Sections 5–7
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 5. Authentication
// ─────────────────────────────────────────────
const TOPIC_AUTHENTICATION = {
  id: "authentication",
  title: "Authentication",
  courseId: "spring-boot-core",
  section: "sbc-security",
  prev: "validation",
  next: "authorization",

  introduction:
    "Authentication is the process of verifying who a user is — the 'who are you?' challenge. " +
    "Spring Security handles authentication by intercepting every HTTP request through a chain of filters before it ever reaches your controller. " +
    "At the centre of this system is the `SecurityFilterChain` bean, which you configure with an `HttpSecurity` DSL to declare which endpoints are public, which require a login, and which HTTP mechanisms (form login, HTTP Basic, OAuth2, JWT, etc.) are active. " +
    "Spring Security also provides `UserDetailsService`, whose single `loadUserByUsername()` method returns a `UserDetails` object that the framework uses to validate credentials. " +
    "Passwords are never stored in plain text — `PasswordEncoder` (typically `BCryptPasswordEncoder`) hashes and verifies them safely.",

  realWorldAnalogy: {
    title: "Hotel Check-In Desk",
    body:
      "Authentication is the check-in desk at a hotel. Before you can reach your room (a protected resource) you must present identification — a passport or driving licence. " +
      "The receptionist (Spring Security filter chain) intercepts every guest (HTTP request) at the lobby, verifies the credentials against the booking system (UserDetailsService), " +
      "and either hands over a keycard (creates a security context / session) or turns you away. " +
      "Once you have your keycard, subsequent doors (requests) are opened automatically until you check out (session expires or logout)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "SecurityFilterChain — the entry point",
      explanation:
        "You configure authentication mechanics by declaring a `SecurityFilterChain` bean. " +
        "`HttpSecurity` is a fluent builder; you chain calls to enable form login, HTTP Basic, or disable CSRF as appropriate. " +
        "From Spring Security 6 the lambda DSL is the only supported style — the old `.and()` chaining is removed.",
      code:
`@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/", "/public/**").permitAll()   // open to everyone
                .anyRequest().authenticated()                      // everything else needs login
            )
            .formLogin(form -> form
                .loginPage("/login")           // custom login page
                .defaultSuccessUrl("/dashboard", true)
                .permitAll()
            )
            .httpBasic(Customizer.withDefaults())  // also allow Authorization: Basic header
            .logout(logout -> logout
                .logoutSuccessUrl("/login?logout")
                .permitAll()
            );
        return http.build();
    }
}`
    },
    {
      step: 2,
      title: "UserDetailsService — providing user data",
      explanation:
        "Spring Security asks `UserDetailsService.loadUserByUsername(username)` to fetch a user by their username during the login attempt. " +
        "You return a `UserDetails` object (commonly `org.springframework.security.core.userdetails.User`) that carries the hashed password and granted authorities. " +
        "For simple apps, `InMemoryUserDetailsManager` is convenient; production apps implement a JDBC or JPA-backed version.",
      code:
`@Bean
public UserDetailsService userDetailsService(PasswordEncoder encoder) {
    // In-memory store — fine for demos, swap for DB-backed impl in production
    UserDetails admin = User.builder()
        .username("admin")
        .password(encoder.encode("admin123"))   // BCrypt hash stored
        .roles("ADMIN", "USER")
        .build();

    UserDetails alice = User.builder()
        .username("alice")
        .password(encoder.encode("alice456"))
        .roles("USER")
        .build();

    return new InMemoryUserDetailsManager(admin, alice);
}

// Custom DB-backed implementation
@Service
public class AppUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {
        AppUser user = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException(
                "User not found: " + username));

        return User.builder()
            .username(user.getUsername())
            .password(user.getPasswordHash())        // already BCrypt-hashed
            .roles(user.getRole())
            .build();
    }
}`
    },
    {
      step: 3,
      title: "BCryptPasswordEncoder — safe password hashing",
      explanation:
        "Never store or compare plain-text passwords. `BCryptPasswordEncoder` applies the BCrypt adaptive hashing algorithm, which is deliberately slow to resist brute-force attacks and automatically salts each hash. " +
        "Declare it as a bean so it can be injected wherever needed (UserDetailsService, registration service, etc.).",
      code:
`// Declare as a @Bean so Spring can inject it everywhere
@Bean
public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder(12); // strength 12 (default is 10)
}

// Registration service — hashing a new password before persisting
@Service
public class RegistrationService {

    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    public void register(String username, String rawPassword) {
        String hashed = passwordEncoder.encode(rawPassword);
        userRepository.save(new AppUser(username, hashed, "USER"));
    }
}

// Spring Security calls passwordEncoder.matches(rawInput, storedHash)
// internally during login — you never do this comparison yourself.`
    }
  ],

  keyTakeaways: [
    "Authentication verifies identity; it answers 'who are you?' before access is granted.",
    "`SecurityFilterChain` is the central configuration bean — define it with the `HttpSecurity` lambda DSL.",
    "`UserDetailsService.loadUserByUsername()` is the hook Spring Security calls to fetch user data.",
    "`BCryptPasswordEncoder` provides adaptive, salted password hashing — always use it, never plain text.",
    "`InMemoryUserDetailsManager` is useful for demos; replace with a DB-backed `UserDetailsService` in production.",
    "Spring Security 6 uses the lambda DSL exclusively — the deprecated `.and()` chaining is gone."
  ],

  practiceQuestions: [
    mcq(
      "sbc-auth-q1",
      "Which method of UserDetailsService does Spring Security call to look up a user during login?",
      ["findByUsername()", "loadUserByUsername()", "getUser()", "authenticate()"],
      "loadUserByUsername()",
      "Spring Security's `DaoAuthenticationProvider` calls `loadUserByUsername(username)` to retrieve a `UserDetails` object, then uses `PasswordEncoder.matches()` to verify the supplied password against the stored hash."
    ),
    coding(
      "sbc-auth-c1",
      "Configure a `SecurityFilterChain` that permits GET requests to `/api/public/**` for everyone, requires authentication for all other requests, enables HTTP Basic auth, and disables CSRF (for a stateless REST API).",
`@Configuration
@EnableWebSecurity
public class ApiSecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        // TODO: permit /api/public/** for all GET requests
        // TODO: require authentication for everything else
        // TODO: enable HTTP Basic auth
        // TODO: disable CSRF
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        // TODO: return a BCryptPasswordEncoder
        return null;
    }
}`,
`@Configuration
@EnableWebSecurity
public class ApiSecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.GET, "/api/public/**").permitAll()
                .anyRequest().authenticated()
            )
            .httpBasic(Customizer.withDefaults());
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. Authorization
// ─────────────────────────────────────────────
const TOPIC_AUTHORIZATION = {
  id: "authorization",
  title: "Authorization",
  courseId: "spring-boot-core",
  section: "sbc-security",
  prev: "authentication",
  next: "basic-security-config",

  introduction:
    "Authorization answers the question 'what are you allowed to do?' — it runs after authentication confirms who you are. " +
    "Spring Security supports two levels of authorization: URL-level (via `authorizeHttpRequests` in the `SecurityFilterChain`) and method-level (via `@PreAuthorize`, `@PostAuthorize`, `@Secured`). " +
    "Roles (e.g. `ROLE_ADMIN`) and authorities (e.g. `READ_ORDERS`) are granted to authenticated users through `UserDetails.getAuthorities()`. " +
    "URL-based rules use `requestMatchers` + matchers like `hasRole()`, `hasAuthority()`, or `hasAnyRole()`. " +
    "Method security is activated with `@EnableMethodSecurity` and lets you express fine-grained access rules directly on service methods using Spring Expression Language (SpEL).",

  realWorldAnalogy: {
    title: "Hotel Key-Card Room Access",
    body:
      "After the check-in desk confirms your identity (authentication), your keycard is programmed with what you are allowed to access (authorization). " +
      "A standard guest keycard opens their room and the gym (USER role). " +
      "A manager keycard also opens the staff offices and back-of-house areas (ADMIN role). " +
      "Even if you are a valid guest, swiping your card at the server room will be denied — you are authenticated but not authorized. " +
      "Spring Security's authorization layer enforces exactly these room-level rules for every HTTP request and every method call."
  },

  conceptSteps: [
    {
      step: 1,
      title: "URL-level authorization with requestMatchers",
      explanation:
        "Inside `authorizeHttpRequests`, rules are evaluated top-to-bottom — the first matching rule wins. " +
        "Use `hasRole()` (which prepends `ROLE_` automatically), `hasAuthority()` (exact match), or `hasAnyRole()` to restrict access. " +
        "Order matters: put specific paths before catch-all `.anyRequest()`.",
      code:
`@Bean
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
        .authorizeHttpRequests(auth -> auth
            // Static assets and login — public
            .requestMatchers("/css/**", "/js/**", "/login").permitAll()

            // Admin-only area — user must have ROLE_ADMIN
            .requestMatchers("/admin/**").hasRole("ADMIN")

            // Both managers and admins can access reports
            .requestMatchers("/reports/**").hasAnyRole("MANAGER", "ADMIN")

            // Require a specific authority (not role) for API writes
            .requestMatchers(HttpMethod.POST, "/api/**").hasAuthority("WRITE_API")

            // Everything else just needs to be logged in
            .anyRequest().authenticated()
        );
    return http.build();
}`
    },
    {
      step: 2,
      title: "Method-level authorization with @PreAuthorize",
      explanation:
        "`@EnableMethodSecurity` (placed on a `@Configuration` class) activates AOP-based method security. " +
        "`@PreAuthorize` evaluates a SpEL expression before the method runs; `@PostAuthorize` evaluates after and can inspect the return value. " +
        "SpEL gives you access to `principal`, `authentication`, `#paramName`, and the standard `hasRole()` / `hasAuthority()` functions.",
      code:
`// Enable method security in your configuration class
@Configuration
@EnableMethodSecurity          // replaces deprecated @EnableGlobalMethodSecurity
public class MethodSecurityConfig { }

// Service methods with fine-grained rules
@Service
public class OrderService {

    // Only users with ROLE_ADMIN may delete orders
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteOrder(Long orderId) {
        orderRepository.deleteById(orderId);
    }

    // Users can view their own orders; admins can view any order
    @PreAuthorize("hasRole('ADMIN') or #username == authentication.name")
    public List<Order> getOrdersFor(String username) {
        return orderRepository.findByUsername(username);
    }

    // Verify return value: owner or admin only
    @PostAuthorize("returnObject.owner == authentication.name or hasRole('ADMIN')")
    public Order getOrder(Long id) {
        return orderRepository.findById(id).orElseThrow();
    }
}`
    },
    {
      step: 3,
      title: "Roles vs Authorities and custom UserDetails",
      explanation:
        "A role is a named group (stored as `ROLE_ADMIN`); an authority is any permission string. " +
        "`hasRole('ADMIN')` is shorthand for `hasAuthority('ROLE_ADMIN')`. " +
        "When you implement `UserDetails` you populate `getAuthorities()` with `GrantedAuthority` objects — you can mix roles and fine-grained permissions in the same list.",
      code:
`// GrantedAuthority is just a String wrapper
public class AppUser implements UserDetails {

    private String username;
    private String password;
    private Set<String> permissions;   // e.g. {"ROLE_ADMIN", "READ_REPORTS", "WRITE_API"}

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return permissions.stream()
            .map(SimpleGrantedAuthority::new)
            .collect(Collectors.toList());
    }

    @Override public String getPassword()  { return password; }
    @Override public String getUsername()  { return username; }
    @Override public boolean isAccountNonExpired()   { return true; }
    @Override public boolean isAccountNonLocked()    { return true; }
    @Override public boolean isCredentialsNonExpired() { return true; }
    @Override public boolean isEnabled()             { return true; }
}

// Usage in @PreAuthorize
// hasRole('ADMIN')        → checks for 'ROLE_ADMIN' in authorities
// hasAuthority('WRITE_API') → exact match on 'WRITE_API'`
    }
  ],

  keyTakeaways: [
    "Authorization determines what an authenticated user can do — it runs after authentication.",
    "URL-level rules live in `authorizeHttpRequests`; method-level rules use `@PreAuthorize` / `@PostAuthorize`.",
    "`@EnableMethodSecurity` must be present on a configuration class to activate method security AOP proxies.",
    "`hasRole('X')` automatically checks for `ROLE_X`; `hasAuthority('X')` is an exact string match.",
    "SpEL in `@PreAuthorize` gives access to `authentication`, `principal`, and method parameters via `#paramName`.",
    "Combine URL rules and method rules for defence-in-depth — neither alone is sufficient."
  ],

  practiceQuestions: [
    mcq(
      "sbc-authz-q1",
      "What annotation must be added to a @Configuration class to activate @PreAuthorize and @PostAuthorize?",
      ["@EnableWebSecurity", "@EnableMethodSecurity", "@EnableGlobalMethodSecurity", "@PreAuthorizeEnabled"],
      "@EnableMethodSecurity",
      "`@EnableMethodSecurity` (Spring Security 5.6+) registers the AOP advice that processes `@PreAuthorize`, `@PostAuthorize`, and `@Secured`. Without it these annotations are silently ignored."
    ),
    coding(
      "sbc-authz-c1",
      "Add method-level security to an `AccountService`. The `closeAccount(Long id)` method should only be callable by users with ROLE_ADMIN. The `getBalance(Long id, String owner)` method should allow the authenticated user to see their own balance or any ROLE_AUDITOR to see any balance.",
`@Service
public class AccountService {

    // TODO: only ADMIN may close an account
    public void closeAccount(Long id) {
        // implementation
    }

    // TODO: owner can see own balance; AUDITOR can see any
    public BigDecimal getBalance(Long id, String owner) {
        // implementation
        return BigDecimal.ZERO;
    }
}`,
`@Service
public class AccountService {

    @PreAuthorize("hasRole('ADMIN')")
    public void closeAccount(Long id) {
        // implementation
    }

    @PreAuthorize("hasRole('AUDITOR') or #owner == authentication.name")
    public BigDecimal getBalance(Long id, String owner) {
        // implementation
        return BigDecimal.ZERO;
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. Basic Security Config
// ─────────────────────────────────────────────
const TOPIC_BASIC_SECURITY_CONFIG = {
  id: "basic-security-config",
  title: "Basic Security Config",
  courseId: "spring-boot-core",
  section: "sbc-security",
  prev: "authorization",
  next: "slf4j",

  introduction:
    "Spring Boot auto-configures a default security setup the moment `spring-boot-starter-security` is on the classpath: all endpoints are protected, a single `user` account is created with a random password printed to the console, and HTTP Basic + form login are both enabled. " +
    "This default is useful for getting started but almost always needs to be replaced with your own `SecurityFilterChain` bean. " +
    "This topic brings together authentication and authorization into one cohesive, production-ready configuration class, covering CSRF handling, session management, remember-me, and the CORS integration points that are frequently needed for REST APIs consumed by JavaScript frontends.",

  realWorldAnalogy: {
    title: "Building Security Blueprint",
    body:
      "Imagine designing the security system for an office building. " +
      "The landlord provides a default setup out of the box: all doors locked, one master key, alarm enabled (Spring Boot auto-config). " +
      "You then hand the security company (Spring Security) a complete blueprint: which entrances are public (permit-all), which floors require a keycard (authenticated), which rooms need a senior badge (hasRole), how visitors sign in at reception (form login), and whether you allow deliveries via a back hatch (HTTP Basic for API clients). " +
      "Your `SecurityConfig` class is that blueprint — everything in one place, completely overriding the landlord's defaults."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Replacing auto-config with a complete SecurityConfig",
      explanation:
        "Defining your own `SecurityFilterChain` bean disables the Spring Boot auto-configured one. " +
        "A typical production config combines `authorizeHttpRequests`, `formLogin`, `httpBasic`, `csrf`, and `sessionManagement` in a single fluent chain.",
      code:
`@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    @Autowired
    private AppUserDetailsService userDetailsService;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            // 1. URL access rules
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/", "/home", "/register", "/css/**").permitAll()
                .requestMatchers("/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            // 2. Form-based login for browser clients
            .formLogin(form -> form
                .loginPage("/login")
                .usernameParameter("email")
                .passwordParameter("pass")
                .defaultSuccessUrl("/dashboard", true)
                .failureUrl("/login?error")
                .permitAll()
            )
            // 3. HTTP Basic for API / tool clients
            .httpBasic(Customizer.withDefaults())
            // 4. Logout
            .logout(logout -> logout
                .logoutUrl("/logout")
                .logoutSuccessUrl("/login?logout")
                .invalidateHttpSession(true)
                .deleteCookies("JSESSIONID")
                .permitAll()
            )
            // 5. Session management
            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
                .maximumSessions(1)
            );
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authManager(HttpSecurity http) throws Exception {
        return http.getSharedObject(AuthenticationManagerBuilder.class)
            .userDetailsService(userDetailsService)
            .passwordEncoder(passwordEncoder())
            .and()
            .build();
    }
}`
    },
    {
      step: 2,
      title: "CSRF and CORS for REST APIs",
      explanation:
        "CSRF (Cross-Site Request Forgery) protection is on by default and works well for server-rendered forms. " +
        "For stateless REST APIs (JWT or HTTP Basic only, no cookies) you should disable CSRF. " +
        "CORS (Cross-Origin Resource Sharing) tells browsers which origins may call your API — configure it with `@CrossOrigin` on controllers or globally via a `CorsConfigurationSource` bean.",
      code:
`// Stateless REST API config — disable CSRF, configure CORS
@Bean
public SecurityFilterChain restFilterChain(HttpSecurity http) throws Exception {
    http
        .csrf(csrf -> csrf.disable())                // safe for stateless JWT APIs
        .cors(cors -> cors.configurationSource(corsConfigurationSource()))
        .sessionManagement(session -> session
            .sessionCreationPolicy(SessionCreationPolicy.STATELESS) // no HTTP session
        )
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/auth/**").permitAll()
            .anyRequest().authenticated()
        )
        .httpBasic(Customizer.withDefaults());
    return http.build();
}

@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("https://myfrontend.example.com"));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
    config.setAllowedHeaders(List.of("Authorization", "Content-Type"));
    config.setAllowCredentials(true);

    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/api/**", config);
    return source;
}`
    },
    {
      step: 3,
      title: "In-memory users with BCrypt for quick setup",
      explanation:
        "For prototypes and integration tests, `InMemoryUserDetailsManager` avoids needing a database. " +
        "Always encode passwords even in-memory — it exercises the same code path as production and avoids accidentally leaking plain-text passwords in logs.",
      code:
`@Bean
public UserDetailsService userDetailsService(PasswordEncoder encoder) {
    UserDetails admin = User.withUsername("admin")
        .password(encoder.encode("secret"))
        .roles("ADMIN", "USER")
        .build();

    UserDetails viewer = User.withUsername("viewer")
        .password(encoder.encode("view123"))
        .roles("USER")
        .build();

    return new InMemoryUserDetailsManager(admin, viewer);
}

// application.properties — override auto-configured default user
// (only applies when you do NOT define your own UserDetailsService bean)
// spring.security.user.name=dev
// spring.security.user.password=devpass
// spring.security.user.roles=ADMIN

// Useful security-related properties
// server.servlet.session.timeout=30m
// spring.security.require-ssl=true  (force HTTPS in production)`
    }
  ],

  keyTakeaways: [
    "Adding `spring-boot-starter-security` auto-secures every endpoint; define your own `SecurityFilterChain` to take control.",
    "A single `SecurityFilterChain` bean covers URL rules, form login, HTTP Basic, logout, and session management.",
    "Disable CSRF for stateless REST APIs that do not use cookies; keep it enabled for session-based web apps.",
    "Configure CORS globally via `CorsConfigurationSource` rather than repeating `@CrossOrigin` on every controller.",
    "`SessionCreationPolicy.STATELESS` prevents Spring Security from creating or using an HTTP session — required for JWT-based APIs.",
    "Use `InMemoryUserDetailsManager` for prototypes and tests; always BCrypt-encode passwords even there."
  ],

  practiceQuestions: [
    mcq(
      "sbc-secconfig-q1",
      "Which session creation policy should you set for a stateless REST API secured with JWT tokens?",
      ["SessionCreationPolicy.ALWAYS", "SessionCreationPolicy.IF_REQUIRED", "SessionCreationPolicy.STATELESS", "SessionCreationPolicy.NEVER"],
      "SessionCreationPolicy.STATELESS",
      "`STATELESS` instructs Spring Security never to create or consult an HTTP session. Each request must carry its own credentials (e.g., a JWT in the Authorization header). This is correct for REST APIs where the server holds no client state between requests."
    ),
    coding(
      "sbc-secconfig-c1",
      "Create a complete `SecurityConfig` class for a REST API. Requirements: CSRF disabled, STATELESS sessions, `/api/public/**` open to all, all other `/api/**` routes require ROLE_USER, HTTP Basic enabled, BCryptPasswordEncoder bean declared, and an in-memory user `api-user` with password `pass123` and role USER.",
`@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // TODO: SecurityFilterChain bean
    //   - disable CSRF
    //   - STATELESS session management
    //   - permit /api/public/**
    //   - require ROLE_USER for /api/**
    //   - enable HTTP Basic

    // TODO: PasswordEncoder bean (BCrypt)

    // TODO: UserDetailsService bean with in-memory user "api-user"/"pass123"/ROLE_USER
}`,
`@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/public/**").permitAll()
                .requestMatchers("/api/**").hasRole("USER")
                .anyRequest().authenticated()
            )
            .httpBasic(Customizer.withDefaults());
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public UserDetailsService userDetailsService(PasswordEncoder encoder) {
        UserDetails user = User.withUsername("api-user")
            .password(encoder.encode("pass123"))
            .roles("USER")
            .build();
        return new InMemoryUserDetailsManager(user);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 8. SLF4J
// ─────────────────────────────────────────────
const TOPIC_SLF4J = {
  id: "slf4j",
  title: "SLF4J",
  courseId: "spring-boot-core",
  section: "sbc-logging",
  prev: "basic-security-config",
  next: "logback",

  introduction:
    "SLF4J (Simple Logging Facade for Java) is an abstraction layer that sits between your application code and the actual logging library (Logback, Log4j2, java.util.logging, etc.). " +
    "Your code calls `Logger` and `LoggerFactory` from `org.slf4j` — it never imports Logback or Log4j2 directly. " +
    "This means you can swap the underlying logging framework in `pom.xml` without touching a single line of application code. " +
    "Spring Boot includes `spring-boot-starter-logging`, which bundles SLF4J + Logback as the default implementation. " +
    "The key benefit of SLF4J's parameterised logging (`log.info(\"User {} logged in\", username)`) is that string concatenation is deferred until the message is actually going to be written, avoiding wasted CPU when the log level is disabled.",

  realWorldAnalogy: {
    title: "Universal Remote Control",
    body:
      "SLF4J is like a universal remote control. Your hand (application code) presses the same buttons every time — Volume Up, Channel Change. " +
      "Behind the scenes the remote can talk to a Samsung TV (Logback), an LG TV (Log4j2), or a projector (JUL) through swappable adapters (SLF4J bindings). " +
      "You never retrain your hand; you just change the binding module on the classpath. " +
      "The universal remote also introduces a smart feature: if the TV is turned off (log level disabled), it does not even bother sending the signal (parameterised message is not formatted)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Declaring a Logger with LoggerFactory",
      explanation:
        "A `Logger` instance is obtained via `LoggerFactory.getLogger(ClassName.class)`. " +
        "Declare it `private static final` so one instance is shared across all instances of the class and initialised at class load time. " +
        "Lombok's `@Slf4j` annotation generates this boilerplate automatically.",
      code:
`import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class PaymentService {

    // Standard SLF4J declaration
    private static final Logger log =
        LoggerFactory.getLogger(PaymentService.class);

    public void processPayment(String orderId, double amount) {
        log.info("Processing payment for order {} — amount \${}", orderId, amount);

        try {
            // ... payment logic ...
            log.debug("Payment gateway responded for order {}", orderId);
        } catch (PaymentException ex) {
            log.error("Payment failed for order {}: {}", orderId, ex.getMessage(), ex);
        }
    }
}

// ── Lombok shortcut ──────────────────────────────────────────────────────
// Add lombok to pom.xml, then:
import lombok.extern.slf4j.Slf4j;

@Slf4j        // generates: private static final Logger log = LoggerFactory.getLogger(...)
@Service
public class PaymentServiceLombok {
    public void processPayment(String orderId) {
        log.info("Processing order {}", orderId);   // same log variable
    }
}`
    },
    {
      step: 2,
      title: "Parameterised logging — deferred string construction",
      explanation:
        "Always use `{}` placeholders instead of string concatenation. " +
        "SLF4J only formats the message string if the log level is enabled for that logger. " +
        "String concatenation with `+` happens eagerly regardless of whether the message will be written, wasting CPU and memory in tight loops.",
      code:
`@Service
public class OrderService {

    private static final Logger log = LoggerFactory.getLogger(OrderService.class);

    public Order createOrder(User user, List<Item> items) {

        // BAD — string concatenated even when DEBUG is off
        // log.debug("Creating order for " + user.getName() + " with " + items.size() + " items");

        // GOOD — message formatted only when DEBUG level is active
        log.debug("Creating order for {} with {} items", user.getName(), items.size());

        Order order = buildOrder(user, items);

        // Structured fields via MDC (Mapped Diagnostic Context)
        MDC.put("orderId", order.getId().toString());
        MDC.put("userId", user.getId().toString());
        log.info("Order created successfully");    // MDC fields appear in log output
        MDC.clear();                               // always clear after the request

        return order;
    }
}`
    },
    {
      step: 3,
      title: "Configuring log levels in application.properties",
      explanation:
        "Spring Boot lets you set log levels in `application.properties` without touching XML. " +
        "The pattern is `logging.level.<package>=<LEVEL>`. " +
        "You can also write log output to a file and control the format.",
      code:
`# application.properties ─────────────────────────────────────────────────

# Root level (everything not otherwise specified)
logging.level.root=WARN

# Your application package — verbose during development
logging.level.com.example=DEBUG

# Third-party libraries — quieten them
logging.level.org.springframework.web=INFO
logging.level.org.hibernate.SQL=DEBUG            # show generated SQL
logging.level.org.hibernate.type.descriptor.sql=TRACE  # show SQL bind params

# Write to a file (in addition to console)
logging.file.name=logs/app.log
logging.file.max-size=10MB
logging.file.max-history=30

# Console log pattern
logging.pattern.console=%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} - %msg%n

# File log pattern (include all MDC keys)
logging.pattern.file=%d{yyyy-MM-dd HH:mm:ss.SSS} [%thread] %-5level %logger - %X %msg%n`
    }
  ],

  keyTakeaways: [
    "SLF4J is a logging facade — your code never imports Logback or Log4j2 directly, only `org.slf4j.*`.",
    "Declare loggers `private static final` using `LoggerFactory.getLogger(MyClass.class)` (or Lombok `@Slf4j`).",
    "Use `{}` parameterised placeholders — string formatting is deferred until the level is confirmed active.",
    "Spring Boot bundles SLF4J + Logback via `spring-boot-starter-logging`; no extra dependency needed.",
    "Set log levels in `application.properties` with `logging.level.<package>=<LEVEL>` — no XML required for basic config.",
    "Use `MDC.put(key, value)` to attach contextual fields (request ID, user ID) that appear in every log line within a thread."
  ],

  practiceQuestions: [
    mcq(
      "sbc-slf4j-q1",
      "Why should you use SLF4J's parameterised logging (log.debug(\"val={}\", x)) instead of string concatenation (log.debug(\"val=\" + x))?",
      [
        "Parameterised logging is required by the Java compiler",
        "String concatenation happens before the level check, wasting CPU when the level is disabled",
        "SLF4J cannot accept concatenated strings",
        "Concatenation works fine; both approaches have identical performance"
      ],
      "String concatenation happens before the level check, wasting CPU when the level is disabled",
      "With `+` concatenation the JVM builds the full string in memory before SLF4J even checks whether DEBUG is active. With `{}` placeholders, SLF4J checks the level first and formats the message only if needed — critical in hot paths."
    ),
    coding(
      "sbc-slf4j-c1",
      "Add SLF4J logging to a `UserService` class. Log at INFO when a user is created (include username), at DEBUG when the repository is called, and at ERROR (with stack trace) if a `DuplicateUserException` is thrown. Use parameterised placeholders throughout.",
`@Service
public class UserService {

    // TODO: declare SLF4J logger

    @Autowired
    private UserRepository userRepository;

    public User createUser(String username, String email) {
        // TODO: log DEBUG before calling repository
        // TODO: log INFO after successful creation
        // TODO: catch DuplicateUserException and log ERROR with stack trace
        return userRepository.save(new User(username, email));
    }
}`,
`@Service
public class UserService {

    private static final Logger log = LoggerFactory.getLogger(UserService.class);

    @Autowired
    private UserRepository userRepository;

    public User createUser(String username, String email) {
        log.debug("Calling repository to create user {}", username);
        try {
            User saved = userRepository.save(new User(username, email));
            log.info("User created successfully: {}", username);
            return saved;
        } catch (DuplicateUserException ex) {
            log.error("Failed to create user {}: {}", username, ex.getMessage(), ex);
            throw ex;
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 9. Logback
// ─────────────────────────────────────────────
const TOPIC_LOGBACK = {
  id: "logback",
  title: "Logback",
  courseId: "spring-boot-core",
  section: "sbc-logging",
  prev: "slf4j",
  next: "logging-levels",

  introduction:
    "Logback is the default logging implementation bundled with Spring Boot (via `spring-boot-starter-logging`). " +
    "It is the successor to Log4j and was written by the same author. " +
    "While basic configuration can live in `application.properties`, production setups typically use a `logback-spring.xml` file placed in `src/main/resources`. " +
    "The `-spring` suffix (vs plain `logback.xml`) lets Logback use Spring Boot's `<springProfile>` extension tag, so you can have different log configurations per environment (dev, staging, prod) within the same file. " +
    "Logback's architecture consists of three components: Loggers (produce log events), Appenders (write them to a destination), and Layouts/Encoders (format the text).",

  realWorldAnalogy: {
    title: "Newspaper Printing Press",
    body:
      "Think of logging as a newspaper operation. " +
      "Reporters (Loggers in your code) write stories (log events) at different levels of urgency — breaking news (ERROR), feature articles (INFO), background research (DEBUG). " +
      "The editorial desk (Logback configuration) decides which stories are worth printing based on their priority (log level). " +
      "Approved stories are routed to printing presses (Appenders): one press prints the morning edition to paper (file appender), another broadcasts to TV (console appender). " +
      "Each press has its own layout template (Encoder/Pattern) that formats the byline, date, and body differently for its medium."
  },

  conceptSteps: [
    {
      step: 1,
      title: "logback-spring.xml — file and console appenders",
      explanation:
        "A typical `logback-spring.xml` defines two appenders — one for the console and a rolling file appender that rotates by date and caps total storage. " +
        "`RollingFileAppender` with `TimeBasedRollingPolicy` is the industry standard: one log file per day, keep 30 days, max 1 GB total.",
      code:
`<!-- src/main/resources/logback-spring.xml -->
<configuration>

    <!-- Re-use Spring Boot's default patterns -->
    <include resource="org/springframework/boot/logging/logback/defaults.xml"/>

    <!-- Console appender -->
    <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
        <encoder>
            <pattern>%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} - %msg%n</pattern>
        </encoder>
    </appender>

    <!-- Rolling file appender — daily rotation -->
    <appender name="FILE"
              class="ch.qos.logback.core.rolling.RollingFileAppender">
        <file>logs/app.log</file>
        <rollingPolicy
            class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
            <fileNamePattern>logs/app.%d{yyyy-MM-dd}.log.gz</fileNamePattern>
            <maxHistory>30</maxHistory>           <!-- keep 30 days -->
            <totalSizeCap>1GB</totalSizeCap>      <!-- total cap -->
        </rollingPolicy>
        <encoder>
            <pattern>%d{yyyy-MM-dd HH:mm:ss.SSS} [%thread] %-5level %logger - %msg%n</pattern>
        </encoder>
    </appender>

    <!-- Root logger — WARN to FILE, let console see more -->
    <root level="WARN">
        <appender-ref ref="FILE"/>
    </root>

    <!-- Application package — DEBUG to console only -->
    <logger name="com.example" level="DEBUG" additivity="false">
        <appender-ref ref="CONSOLE"/>
        <appender-ref ref="FILE"/>
    </logger>

</configuration>`
    },
    {
      step: 2,
      title: "springProfile — per-environment configuration",
      explanation:
        "The `<springProfile>` tag is unique to `logback-spring.xml` (not plain `logback.xml`). " +
        "It activates sections of the configuration only when the named Spring profile is active, allowing verbose console logging in dev and quiet file-only logging in prod — all in one file.",
      code:
`<!-- logback-spring.xml with profile-specific sections -->
<configuration>

    <include resource="org/springframework/boot/logging/logback/defaults.xml"/>

    <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
        <encoder>
            <pattern>%d{HH:mm:ss} %-5level %logger{30} — %msg%n</pattern>
        </encoder>
    </appender>

    <appender name="FILE"
              class="ch.qos.logback.core.rolling.RollingFileAppender">
        <file>logs/app.log</file>
        <rollingPolicy
            class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
            <fileNamePattern>logs/app.%d{yyyy-MM-dd}.gz</fileNamePattern>
            <maxHistory>60</maxHistory>
        </rollingPolicy>
        <encoder>
            <pattern>%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger - %X{requestId} %msg%n</pattern>
        </encoder>
    </appender>

    <!-- Development: DEBUG to console only -->
    <springProfile name="dev">
        <root level="INFO">
            <appender-ref ref="CONSOLE"/>
        </root>
        <logger name="com.example" level="DEBUG" additivity="false">
            <appender-ref ref="CONSOLE"/>
        </logger>
    </springProfile>

    <!-- Production: WARN to file, ERROR to separate error log -->
    <springProfile name="prod">
        <root level="WARN">
            <appender-ref ref="FILE"/>
        </root>
        <logger name="com.example" level="INFO" additivity="false">
            <appender-ref ref="FILE"/>
        </logger>
    </springProfile>

</configuration>`
    },
    {
      step: 3,
      title: "Async appender and JSON structured logging",
      explanation:
        "Synchronous file writes can block request threads in high-throughput apps. " +
        "Wrapping an appender with `AsyncAppender` offloads writes to a background thread with a queue. " +
        "For log aggregation platforms (ELK, Datadog, Splunk) switch to JSON output using `logstash-logback-encoder`.",
      code:
`<!-- Async wrapper — reduces I/O latency on request threads -->
<appender name="ASYNC_FILE" class="ch.qos.logback.classic.AsyncAppender">
    <queueSize>512</queueSize>
    <discardingThreshold>0</discardingThreshold> <!-- never discard WARN/ERROR -->
    <appender-ref ref="FILE"/>
</appender>

<!-- JSON structured logging (add logstash-logback-encoder to pom.xml) -->
<!--
<dependency>
    <groupId>net.logstash.logback</groupId>
    <artifactId>logstash-logback-encoder</artifactId>
    <version>7.4</version>
</dependency>
-->
<appender name="JSON_CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
    <encoder class="net.logstash.logback.encoder.LogstashEncoder">
        <!-- Adds timestamp, level, logger, message, MDC fields as JSON -->
        <includeCallerData>false</includeCallerData>
    </encoder>
</appender>

<!-- Sample JSON output line:
{
  "@timestamp": "2025-06-01T14:23:45.123Z",
  "level": "INFO",
  "logger_name": "com.example.PaymentService",
  "message": "Payment processed",
  "orderId": "ORD-001",
  "userId": "42"
}
-->`
    }
  ],

  keyTakeaways: [
    "Logback is Spring Boot's default logging implementation — no extra dependency needed beyond `spring-boot-starter`.",
    "Name the config file `logback-spring.xml` (not `logback.xml`) to use Spring's `<springProfile>` extension.",
    "`<springProfile name=\"dev\">` blocks activate only when the named profile is active — ideal for per-env log levels.",
    "`RollingFileAppender` with `TimeBasedRollingPolicy` is the standard for production file logging with daily rotation.",
    "Wrap slow appenders with `AsyncAppender` to avoid blocking request threads on I/O.",
    "Switch to JSON logging (logstash-logback-encoder) when shipping logs to ELK, Datadog, or similar platforms."
  ],

  practiceQuestions: [
    mcq(
      "sbc-logback-q1",
      "What is the main advantage of naming the Logback config file `logback-spring.xml` instead of `logback.xml`?",
      [
        "Spring Boot loads it earlier in the startup lifecycle",
        "It enables the <springProfile> tag for profile-specific log configuration",
        "It automatically enables async logging",
        "It disables the default console appender"
      ],
      "It enables the <springProfile> tag for profile-specific log configuration",
      "The `-spring` suffix tells Spring Boot to process the file through its Logback extension, which activates the `<springProfile>` tag. A plain `logback.xml` is processed directly by Logback before Spring Boot starts, so Spring's extensions are not available."
    ),
    coding(
      "sbc-logback-c1",
      "Write a `logback-spring.xml` that: (1) logs everything at INFO to the console for the `dev` profile, (2) logs everything at WARN to a rolling file (`logs/app.log`, daily rotation, 14-day retention) for the `prod` profile, and (3) always logs `com.example` at DEBUG regardless of profile.",
`<!-- src/main/resources/logback-spring.xml -->
<configuration>

    <!-- TODO: console appender with pattern: %d{HH:mm:ss} %-5level %logger{30} - %msg%n -->

    <!-- TODO: rolling file appender at logs/app.log, daily rotation, 14-day retention -->

    <!-- TODO: dev profile — root INFO to console -->

    <!-- TODO: prod profile — root WARN to file -->

    <!-- TODO: com.example always at DEBUG (both profiles) -->

</configuration>`,
`<!-- src/main/resources/logback-spring.xml -->
<configuration>
    <include resource="org/springframework/boot/logging/logback/defaults.xml"/>

    <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
        <encoder>
            <pattern>%d{HH:mm:ss} %-5level %logger{30} - %msg%n</pattern>
        </encoder>
    </appender>

    <appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
        <file>logs/app.log</file>
        <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
            <fileNamePattern>logs/app.%d{yyyy-MM-dd}.gz</fileNamePattern>
            <maxHistory>14</maxHistory>
        </rollingPolicy>
        <encoder>
            <pattern>%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger - %msg%n</pattern>
        </encoder>
    </appender>

    <springProfile name="dev">
        <root level="INFO"><appender-ref ref="CONSOLE"/></root>
    </springProfile>

    <springProfile name="prod">
        <root level="WARN"><appender-ref ref="FILE"/></root>
    </springProfile>

    <logger name="com.example" level="DEBUG"/>

</configuration>`
    )
  ]
};

// ─────────────────────────────────────────────
// 10. Logging Levels
// ─────────────────────────────────────────────
const TOPIC_LOGGING_LEVELS = {
  id: "logging-levels",
  title: "Logging Levels",
  courseId: "spring-boot-core",
  section: "sbc-logging",
  prev: "logback",
  next: "dev-test-prod-profiles",

  introduction:
    "SLF4J and Logback define five standard log levels in ascending severity: TRACE, DEBUG, INFO, WARN, and ERROR. " +
    "A logger configured at a given level will emit messages at that level and all higher-severity levels. " +
    "Setting a logger to DEBUG means DEBUG, INFO, WARN, and ERROR messages all appear; TRACE is suppressed. " +
    "Choosing the right level for each message is an architectural decision — it determines what appears in production logs, how much noise developers deal with, and what data is available when diagnosing an incident. " +
    "Spring Boot's default root level is INFO, which is a sensible production starting point; individual packages can be tuned finer or coarser.",

  realWorldAnalogy: {
    title: "Hospital Triage System",
    body:
      "A hospital emergency department triages patients by severity: Resuscitation (ERROR), Emergency (WARN), Urgent (INFO), Semi-urgent (DEBUG), Non-urgent (TRACE). " +
      "During a quiet night shift (production) the team focuses only on Emergency and Resuscitation cases — lower priorities are deferred (log level INFO). " +
      "During a training day (development / staging) all cases including Non-urgent are handled so trainees learn the full range (log level TRACE or DEBUG). " +
      "The triage threshold (configured log level) determines which patients get immediate attention — messages below the threshold are not ignored, they simply do not surface in the current environment."
  },

  conceptSteps: [
    {
      step: 1,
      title: "The five levels — when to use each",
      explanation:
        "Each level has a clear semantic contract. Mixing them up (e.g., logging a routine database call at WARN) causes alert fatigue and makes incident response harder. " +
        "Follow the guidelines below consistently across the codebase.",
      code:
`@Service
public class OrderService {

    private static final Logger log = LoggerFactory.getLogger(OrderService.class);

    public Order processOrder(Order order) {

        // TRACE — ultra-verbose, method entry/exit, loop iterations
        // Use for: detailed diagnostic steps only a developer debugging a specific function needs
        log.trace("Entering processOrder with order={}", order);

        // DEBUG — diagnostic information useful during development & troubleshooting
        // Use for: query parameters, service call arguments, branch decisions
        log.debug("Fetching inventory for {} items", order.getItems().size());

        // INFO — normal, expected business events — the 'what happened' story
        // Use for: order created, user logged in, payment processed, job started/finished
        log.info("Order {} created for customer {}", order.getId(), order.getCustomerId());

        // WARN — unexpected situation handled gracefully; worth monitoring
        // Use for: deprecated API usage, slow response, retry attempt, fallback activated
        if (order.getTotal() > 10_000) {
            log.warn("Large order detected: id={} total=\${}", order.getId(), order.getTotal());
        }

        // ERROR — operation failed; requires attention; may impact users
        // Always include the exception as the LAST argument so the stack trace is appended
        try {
            return save(order);
        } catch (DatabaseException ex) {
            log.error("Failed to persist order {}: {}", order.getId(), ex.getMessage(), ex);
            throw ex;
        }
    }
}`
    },
    {
      step: 2,
      title: "Configuring levels per package",
      explanation:
        "Different packages and third-party libraries warrant different levels. " +
        "Spring Boot lets you configure levels in `application.properties` or `application-<profile>.properties` without touching `logback-spring.xml`.",
      code:
`# application.properties — baseline (production-like)
logging.level.root=WARN
logging.level.com.example=INFO
logging.level.org.springframework.web=WARN
logging.level.org.hibernate.SQL=WARN

# application-dev.properties — verbose for development
logging.level.root=INFO
logging.level.com.example=DEBUG
logging.level.org.springframework.web=DEBUG
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE  # bind params

# application-prod.properties — quiet file logging
logging.level.root=WARN
logging.level.com.example=INFO
logging.file.name=/var/log/myapp/app.log

# Runtime level change (Spring Boot Actuator — no restart needed)
# POST /actuator/loggers/com.example
# Body: { "configuredLevel": "DEBUG" }
# Requires: management.endpoints.web.exposure.include=loggers`
    },
    {
      step: 3,
      title: "MDC for structured context across a request",
      explanation:
        "Mapped Diagnostic Context (MDC) lets you attach key-value pairs to the current thread's logging context. " +
        "Every log message produced within that thread automatically includes the MDC values — essential for correlating all log lines for a single HTTP request in production.",
      code:
`// Servlet filter — populate MDC at the start of every request
@Component
public class RequestLoggingFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain)
            throws ServletException, IOException {

        String requestId = UUID.randomUUID().toString().substring(0, 8);
        String userId    = extractUserId(request);  // from JWT / session

        MDC.put("requestId", requestId);
        MDC.put("userId",    userId != null ? userId : "anonymous");
        response.setHeader("X-Request-Id", requestId);

        try {
            chain.doFilter(request, response);
        } finally {
            MDC.clear();  // CRITICAL — must clear to avoid leaking into thread pool
        }
    }
}

// Logback pattern that includes MDC fields
// %d{HH:mm:ss} [%X{requestId}] [%X{userId}] %-5level %logger - %msg%n
//
// Output:
// 14:03:22 [a3f1b2c4] [user-99] INFO  com.example.OrderService - Order ORD-42 created`
    }
  ],

  keyTakeaways: [
    "Five levels in ascending severity: TRACE < DEBUG < INFO < WARN < ERROR.",
    "Setting a logger to level X means X and all higher levels (X, WARN, ERROR) are emitted.",
    "TRACE: step-by-step diagnostic. DEBUG: useful dev/troubleshoot info. INFO: normal business events. WARN: handled anomaly. ERROR: failure requiring attention.",
    "Always pass the exception as the last argument to log.error() so Logback appends the full stack trace.",
    "Configure levels per package in `application-<profile>.properties` for environment-specific verbosity.",
    "Use MDC (Mapped Diagnostic Context) to attach requestId / userId to every log line in a request thread."
  ],

  practiceQuestions: [
    mcq(
      "sbc-loglevels-q1",
      "If a logger is configured at level INFO, which of the following log calls will actually produce output?",
      [
        "log.trace(\"entering method\")",
        "log.debug(\"query params: {}\", params)",
        "log.info(\"user logged in: {}\", username)",
        "log.trace(\"loop iteration {}\")"
      ],
      "log.info(\"user logged in: {}\", username)",
      "INFO level means INFO, WARN, and ERROR messages are emitted. TRACE and DEBUG are below INFO and are suppressed. Only `log.info(...)` (and any warn/error calls) would produce output."
    ),
    coding(
      "sbc-loglevels-c1",
      "Add a `RequestLoggingFilter` that: (1) generates a UUID-based request ID, (2) stores it in MDC under key 'reqId', (3) sets it as response header 'X-Request-Id', and (4) logs at INFO when the request starts and completes (including HTTP method, URI, and response status). Clear MDC in a finally block.",
`@Component
public class RequestLoggingFilter extends OncePerRequestFilter {

    // TODO: declare SLF4J logger

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain)
            throws ServletException, IOException {
        // TODO: generate short UUID, store in MDC as "reqId"
        // TODO: set X-Request-Id response header
        // TODO: log INFO request start (method + URI)
        // TODO: call chain.doFilter(request, response)
        // TODO: log INFO request end (status)
        // TODO: clear MDC in finally block
    }
}`,
`@Component
public class RequestLoggingFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(RequestLoggingFilter.class);

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain)
            throws ServletException, IOException {

        String reqId = UUID.randomUUID().toString().substring(0, 8);
        MDC.put("reqId", reqId);
        response.setHeader("X-Request-Id", reqId);

        log.info("Request started: {} {}", request.getMethod(), request.getRequestURI());
        try {
            chain.doFilter(request, response);
            log.info("Request completed: {} {} -> {}",
                request.getMethod(), request.getRequestURI(), response.getStatus());
        } finally {
            MDC.clear();
        }
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 11. Dev / Test / Prod Profiles
// ─────────────────────────────────────────────
const TOPIC_DEV_TEST_PROD = {
  id: "dev-test-prod-profiles",
  title: "Dev / Test / Prod Profiles",
  courseId: "spring-boot-core",
  section: "sbc-profiles",
  prev: "logging-levels",
  next: "env-config",

  introduction:
    "Spring Profiles let you define groups of beans and configuration that are active only in certain environments. " +
    "The most common use is having separate `application-dev.properties`, `application-test.properties`, and `application-prod.properties` files that override values from the base `application.properties`. " +
    "The active profile is controlled by the `spring.profiles.active` property (environment variable, JVM argument, or property file). " +
    "On the code side, `@Profile(\"dev\")` on a `@Bean` or `@Component` means that bean is only instantiated when the named profile is active — enabling you to swap entire implementations (e.g., in-memory vs real database, mock vs real payment gateway) without changing any source code.",

  realWorldAnalogy: {
    title: "Movie Set Costume Department",
    body:
      "A film production company has the same actors (your code classes) but different costumes and props depending on the scene being shot: rehearsal (dev), screen test (test), or premiere night (prod). " +
      "The costume department (Spring Profiles) dresses the actors differently for each context — a development rehearsal uses simple stand-in props (H2 in-memory DB), a screen test uses realistic props (Testcontainers), and the premiere uses the actual wardrobe (production PostgreSQL). " +
      "The director (deploy pipeline) tells the costume team which scene is being filmed by setting `spring.profiles.active` before the cameras roll."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Profile-specific properties files",
      explanation:
        "Spring Boot automatically loads `application-{profile}.properties` (or `.yml`) when a profile is active. " +
        "Values in the profile file override matching keys in the base `application.properties`. " +
        "Profiles are activated via the `spring.profiles.active` property.",
      code:
`# ─── application.properties ─── (shared defaults) ────────────────────────
app.name=My App
spring.datasource.driver-class-name=org.postgresql.Driver
server.port=8080
logging.level.root=WARN

# ─── application-dev.properties ─── (local development) ──────────────────
spring.datasource.url=jdbc:h2:mem:devdb;DB_CLOSE_DELAY=-1
spring.datasource.username=sa
spring.datasource.password=
spring.h2.console.enabled=true          # H2 browser console
spring.jpa.show-sql=true
logging.level.com.example=DEBUG
spring.mail.host=localhost              # MailHog / Mailtrap for local testing

# ─── application-prod.properties ─── (production server) ─────────────────
spring.datasource.url=\${DB_URL}          # injected by environment variable
spring.datasource.username=\${DB_USER}
spring.datasource.password=\${DB_PASS}
spring.jpa.show-sql=false
logging.level.root=WARN
logging.file.name=/var/log/myapp/app.log
spring.mail.host=smtp.sendgrid.net

# ─── Activating a profile ─────────────────────────────────────────────────
# In application.properties:            spring.profiles.active=dev
# As JVM arg:                           -Dspring.profiles.active=prod
# As environment variable:              SPRING_PROFILES_ACTIVE=prod
# In Maven test plugin:                 -Dspring.profiles.active=test`
    },
    {
      step: 2,
      title: "@Profile on beans — swapping implementations",
      explanation:
        "`@Profile` on a class or method means the bean is only registered when the named profile is active. " +
        "This is perfect for swapping infrastructure adapters (real vs mock payment gateway, real vs stub email sender) without `if` statements in your business logic.",
      code:
`// ── Payment gateway — interface ────────────────────────────────────────
public interface PaymentGateway {
    PaymentResult charge(String cardToken, BigDecimal amount);
}

// ── Real implementation — only loaded in 'prod' ─────────────────────────
@Service
@Profile("prod")
public class StripePaymentGateway implements PaymentGateway {

    @Override
    public PaymentResult charge(String cardToken, BigDecimal amount) {
        // Call real Stripe API
        return stripeClient.charge(cardToken, amount);
    }
}

// ── Stub implementation — loaded in 'dev' and 'test' ───────────────────
@Service
@Profile({"dev", "test"})
public class MockPaymentGateway implements PaymentGateway {

    @Override
    public PaymentResult charge(String cardToken, BigDecimal amount) {
        // Always succeed; never calls external service
        return PaymentResult.success("mock-charge-" + UUID.randomUUID());
    }
}

// ── @Bean variant inside @Configuration ────────────────────────────────
@Configuration
public class NotificationConfig {

    @Bean
    @Profile("prod")
    public EmailSender sesEmailSender() {
        return new AwsSesEmailSender();
    }

    @Bean
    @Profile("!prod")   // active in every profile EXCEPT prod
    public EmailSender loggingEmailSender() {
        return new LoggingEmailSender();   // just logs the email, no SMTP
    }
}`
    },
    {
      step: 3,
      title: "Programmatic profile access and multi-profile activation",
      explanation:
        "You can inject `Environment` to check the active profiles at runtime, or use `@ActiveProfiles` in tests. " +
        "Multiple profiles can be active simultaneously — useful for cross-cutting concerns like `cloud` or `metrics`.",
      code:
`// Inject Environment to read active profiles
@Service
public class FeatureFlags {

    @Autowired
    private Environment env;

    public boolean isDevMode() {
        return Arrays.asList(env.getActiveProfiles()).contains("dev");
    }

    public void logActiveProfiles() {
        log.info("Active profiles: {}", Arrays.toString(env.getActiveProfiles()));
    }
}

// ── Activating multiple profiles ────────────────────────────────────────
// application.properties
// spring.profiles.active=dev,metrics,featureX

// ── @ActiveProfiles in Spring Boot test ─────────────────────────────────
@SpringBootTest
@ActiveProfiles("test")
class OrderServiceTest {

    @Autowired
    private PaymentGateway gateway;  // MockPaymentGateway injected (profile "test")

    @Test
    void chargeSucceeds() {
        PaymentResult result = gateway.charge("tok_test", BigDecimal.TEN);
        assertThat(result.isSuccess()).isTrue();
    }
}

// ── Profile groups (Spring Boot 2.4+) ───────────────────────────────────
// application.properties
// spring.profiles.group.local=dev,h2,mockmail
// Activating "local" activates dev + h2 + mockmail automatically`
    }
  ],

  keyTakeaways: [
    "Profile-specific files follow the naming convention `application-{profile}.properties` and override the base file.",
    "Set the active profile via `spring.profiles.active` property, `SPRING_PROFILES_ACTIVE` env var, or `-D` JVM argument.",
    "`@Profile(\"prod\")` on a `@Bean` or `@Component` restricts that bean to the named profile.",
    "`@Profile(\"!prod\")` means 'active in every profile except prod' — useful for dev/test infrastructure.",
    "Multiple profiles can be active simultaneously: `spring.profiles.active=dev,metrics`.",
    "Use `@ActiveProfiles` in tests and `Environment.getActiveProfiles()` programmatically to inspect the current profile."
  ],

  practiceQuestions: [
    mcq(
      "sbc-profiles-q1",
      "You annotate a @Bean with @Profile(\"!prod\"). In which environments will this bean be created?",
      [
        "Only in the prod environment",
        "Only when no profile is active",
        "In every environment except prod",
        "Never — !prod is invalid syntax"
      ],
      "In every environment except prod",
      "The `!` prefix negates the profile condition. `@Profile(\"!prod\")` means the bean is registered when the `prod` profile is NOT active — so it loads in dev, test, staging, and with no profile set."
    ),
    coding(
      "sbc-profiles-c1",
      "Create two `NotificationService` implementations: `SmtpNotificationService` (active only in prod) and `ConsoleNotificationService` (active in dev and test). Both implement a `NotificationService` interface with a `send(String to, String subject, String body)` method. Show the properties that activate each profile.",
`public interface NotificationService {
    void send(String to, String subject, String body);
}

// TODO: SmtpNotificationService — active in prod only
// TODO: ConsoleNotificationService — active in dev and test

// application-dev.properties
// TODO: set active profile

// application-prod.properties
// TODO: set active profile`,
`public interface NotificationService {
    void send(String to, String subject, String body);
}

@Service
@Profile("prod")
public class SmtpNotificationService implements NotificationService {
    private static final Logger log = LoggerFactory.getLogger(SmtpNotificationService.class);

    @Override
    public void send(String to, String subject, String body) {
        // Real SMTP send via JavaMailSender
        log.info("Sending email via SMTP to {}: {}", to, subject);
    }
}

@Service
@Profile({"dev", "test"})
public class ConsoleNotificationService implements NotificationService {
    private static final Logger log = LoggerFactory.getLogger(ConsoleNotificationService.class);

    @Override
    public void send(String to, String subject, String body) {
        log.info("[MOCK EMAIL] To: {} | Subject: {} | Body: {}", to, subject, body);
    }
}

// application-dev.properties
// spring.profiles.active=dev

// application-prod.properties
// spring.profiles.active=prod`
    )
  ]
};

// ─────────────────────────────────────────────
// 12. Environment Config
// ─────────────────────────────────────────────
const TOPIC_ENV_CONFIG = {
  id: "env-config",
  title: "Environment Config",
  courseId: "spring-boot-core",
  section: "sbc-profiles",
  prev: "dev-test-prod-profiles",
  next: "junit5",

  introduction:
    "Externalising configuration — keeping environment-specific values out of packaged JARs — is one of the Twelve-Factor App principles. " +
    "Spring Boot's `Environment` abstraction unifies all configuration sources: `application.properties` files, OS environment variables, JVM system properties, command-line arguments, and `@PropertySource` files. " +
    "They are consulted in a strict priority order, with command-line arguments overriding everything and `application.properties` being the baseline. " +
    "`@Value` injects individual properties directly into fields or constructor parameters. " +
    "`@ConfigurationProperties` binds an entire prefix of properties to a typed POJO — the preferred approach for anything beyond a handful of values, as it gives you validation, IDE autocompletion, and type safety.",

  realWorldAnalogy: {
    title: "Restaurant Menu vs Chef's Adjustments",
    body:
      "A restaurant's `application.properties` is the printed menu — the default offering for all customers. " +
      "Profile-specific files are seasonal specials — extra options active only in summer (dev) or winter (prod). " +
      "The head chef can make last-minute adjustments at runtime with a verbal instruction (command-line argument or environment variable) that overrides the printed menu for that sitting. " +
      "A diner with severe allergies submits a note (JVM system property) that modifies their specific dish further. " +
      "Spring Boot's `Environment` is the maitre d' who consults all these sources in the correct priority order to decide exactly what gets served."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@Value — injecting individual properties",
      explanation:
        "`@Value(\"\\${property.key}\")` injects a single property. " +
        "You can provide a default after the colon: `@Value(\"\\${app.timeout:30}\")`. " +
        "SpEL expressions like `@Value(\"#{\\${app.prices}.size()}\")` are also supported. " +
        "Property values are resolved from all `Environment` sources according to priority.",
      code:
`@Service
public class EmailService {

    // Simple string property — required, fails to start if missing
    @Value("\${mail.smtp.host}")
    private String smtpHost;

    // Integer with default 587 if not configured
    @Value("\${mail.smtp.port:587}")
    private int smtpPort;

    // Boolean flag
    @Value("\${mail.smtp.auth:true}")
    private boolean smtpAuth;

    // SpEL: comma-separated list to a List<String>
    @Value("#{\"\${app.admin.emails}\".split(',')}")
    private List<String> adminEmails;

    @PostConstruct
    public void logConfig() {
        log.info("SMTP config: {}:{} auth={}", smtpHost, smtpPort, smtpAuth);
    }
}

# application.properties
# mail.smtp.host=smtp.example.com
# mail.smtp.port=465
# mail.smtp.auth=true
# app.admin.emails=alice@example.com,bob@example.com`
    },
    {
      step: 2,
      title: "@ConfigurationProperties — type-safe config POJOs",
      explanation:
        "`@ConfigurationProperties(prefix = \"app\")` binds all `app.*` properties to fields in an annotated class. " +
        "Add `@Validated` and JSR-303 annotations (e.g., `@NotNull`, `@Min`) for startup-time validation. " +
        "Register the class with `@EnableConfigurationProperties` or annotate it with `@Component`.",
      code:
`// application.properties
// app.service.base-url=https://api.example.com
// app.service.timeout-ms=5000
// app.service.max-retries=3
// app.service.api-key=\${API_KEY}   <- from environment variable

@ConfigurationProperties(prefix = "app.service")
@Validated
@Component
public class ServiceProperties {

    @NotEmpty
    private String baseUrl;

    @Min(100) @Max(30_000)
    private int timeoutMs = 5000;       // default 5 s

    @Min(0) @Max(10)
    private int maxRetries = 3;

    @NotEmpty
    private String apiKey;

    // getters and setters (or use Lombok @Data)
    public String getBaseUrl() { return baseUrl; }
    public void setBaseUrl(String baseUrl) { this.baseUrl = baseUrl; }

    public int getTimeoutMs() { return timeoutMs; }
    public void setTimeoutMs(int timeoutMs) { this.timeoutMs = timeoutMs; }

    public int getMaxRetries() { return maxRetries; }
    public void setMaxRetries(int maxRetries) { this.maxRetries = maxRetries; }

    public String getApiKey() { return apiKey; }
    public void setApiKey(String apiKey) { this.apiKey = apiKey; }
}

// Inject the typed POJO wherever needed
@Service
public class ExternalApiClient {

    private final ServiceProperties props;

    public ExternalApiClient(ServiceProperties props) {
        this.props = props;
    }

    public String callApi(String path) {
        String url = props.getBaseUrl() + path;
        // use props.getTimeoutMs(), props.getApiKey() ...
        return restTemplate.getForObject(url, String.class);
    }
}`
    },
    {
      step: 3,
      title: "Property source priority and environment variables",
      explanation:
        "Spring Boot evaluates property sources in a defined order — higher entries win. " +
        "Knowing this order is critical for overriding values per environment without rebuilding the JAR. " +
        "OS environment variables use `UPPER_CASE_WITH_UNDERSCORES` and are automatically mapped to `lower.case.dot.notation`.",
      code:
`// Priority order (1 = highest, overrides everything below it):
// 1. Command-line arguments         --server.port=9090
// 2. SPRING_APPLICATION_JSON        inline JSON via env var
// 3. OS environment variables       SPRING_DATASOURCE_URL=jdbc:...
// 4. JVM system properties          -Dserver.port=9090
// 5. Random value properties        \${random.uuid}
// 6. Profile-specific files         application-prod.properties
// 7. application.properties         (base)
// 8. @PropertySource annotations
// 9. Default values in @Value       @Value("\${key:default}")

// Environment variable mapping examples:
// SPRING_DATASOURCE_URL         -> spring.datasource.url
// SPRING_DATASOURCE_USERNAME    -> spring.datasource.username
// APP_SERVICE_BASE_URL          -> app.service.base-url   (kebab-case)
// APP_SERVICE_TIMEOUT_MS        -> app.service.timeout-ms

// Kubernetes / Docker: inject env vars from secrets
// env:
//   - name: SPRING_DATASOURCE_PASSWORD
//     valueFrom:
//       secretKeyRef:
//         name: db-secret
//         key: password

// Running the JAR with overrides — no rebuild needed
// java -jar app.jar --spring.profiles.active=prod --server.port=9090
// SPRING_PROFILES_ACTIVE=prod java -jar app.jar`
    }
  ],

  keyTakeaways: [
    "Externalise all environment-specific values — never hardcode database URLs, API keys, or hostnames in source code.",
    "`@Value(\"\\${key:default}\")` injects a single property with an optional default.",
    "`@ConfigurationProperties(prefix = \"x\")` binds an entire group of properties to a typed, validatable POJO.",
    "Command-line args override env vars, which override profile files, which override `application.properties`.",
    "OS environment variables use `UPPER_SNAKE_CASE`; Spring Boot automatically maps them to `lower.dot.case`.",
    "Use `@Validated` on `@ConfigurationProperties` classes to catch missing or invalid config at startup, not at runtime."
  ],

  practiceQuestions: [
    mcq(
      "sbc-envconfig-q1",
      "You have `server.port=8080` in application.properties. A teammate runs the JAR with `java -jar app.jar --server.port=9090`. Which port does the app start on?",
      ["8080 — application.properties always wins", "9090 — command-line arguments have the highest priority", "A random port — conflict causes random selection", "The app fails to start due to port conflict"],
      "9090 — command-line arguments have the highest priority",
      "Command-line arguments sit at the top of Spring Boot's property source priority list and override all file-based configuration. This makes them ideal for temporary overrides without modifying any files."
    ),
    coding(
      "sbc-envconfig-c1",
      "Create a `@ConfigurationProperties` class for prefix `payment` with fields: `gatewayUrl` (String, required), `timeoutSeconds` (int, default 10, min 1 max 60), and `apiKey` (String, required). Show the matching `application.properties` entries, including reading `apiKey` from an environment variable `PAYMENT_API_KEY`.",
`// PaymentProperties.java
// TODO: @ConfigurationProperties prefix="payment"
// TODO: @Validated + @Component
public class PaymentProperties {
    // TODO: gatewayUrl — @NotEmpty
    // TODO: timeoutSeconds — default 10, @Min(1) @Max(60)
    // TODO: apiKey — @NotEmpty
    // TODO: getters and setters
}

# application.properties
# TODO: payment.gateway-url
# TODO: payment.timeout-seconds
# TODO: payment.api-key reading from env var PAYMENT_API_KEY`,
`// PaymentProperties.java
@ConfigurationProperties(prefix = "payment")
@Validated
@Component
public class PaymentProperties {

    @NotEmpty
    private String gatewayUrl;

    @Min(1) @Max(60)
    private int timeoutSeconds = 10;

    @NotEmpty
    private String apiKey;

    public String getGatewayUrl() { return gatewayUrl; }
    public void setGatewayUrl(String gatewayUrl) { this.gatewayUrl = gatewayUrl; }

    public int getTimeoutSeconds() { return timeoutSeconds; }
    public void setTimeoutSeconds(int timeoutSeconds) { this.timeoutSeconds = timeoutSeconds; }

    public String getApiKey() { return apiKey; }
    public void setApiKey(String apiKey) { this.apiKey = apiKey; }
}

# application.properties
payment.gateway-url=https://payments.example.com/v1
payment.timeout-seconds=15
payment.api-key=\${PAYMENT_API_KEY}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export registry
// ─────────────────────────────────────────────
export const SB_CORE_PART2A = {
  "spring-boot-core::sbc-security::authentication": TOPIC_AUTHENTICATION,
  "spring-boot-core::sbc-security::authorization": TOPIC_AUTHORIZATION,
  "spring-boot-core::sbc-security::basic-security-config": TOPIC_BASIC_SECURITY_CONFIG,
  "spring-boot-core::sbc-logging::slf4j": TOPIC_SLF4J,
  "spring-boot-core::sbc-logging::logback": TOPIC_LOGBACK,
  "spring-boot-core::sbc-logging::logging-levels": TOPIC_LOGGING_LEVELS,
  "spring-boot-core::sbc-profiles::dev-test-prod-profiles": TOPIC_DEV_TEST_PROD,
  "spring-boot-core::sbc-profiles::env-config": TOPIC_ENV_CONFIG,
};
