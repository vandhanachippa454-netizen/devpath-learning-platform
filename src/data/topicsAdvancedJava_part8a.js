// topicsAdvancedJava_part8a.js — Advanced Java: Security + Web Services
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 1. Authentication
// ─────────────────────────────────────────────
const TOPIC_AUTHENTICATION = {
  id: "authentication",
  title: "Authentication",
  courseId: "java-advanced",
  section: "security",
  prev: "integration-testing",
  next: "authorization",

  introduction:
    "Authentication is the process of verifying who a user is, while authorization determines what that verified user is allowed to do. " +
    "Spring Security handles authentication through a chain of filters that intercept every HTTP request before it reaches your controllers. " +
    "The core abstraction is the SecurityFilterChain, which you configure to choose between form-based login, HTTP Basic, OAuth2, and more. " +
    "UserDetailsService bridges Spring Security and your user store by loading a UserDetails object (username, password, roles) at login time.",

  realWorldAnalogy: {
    title: "Airport Security Checkpoint",
    body:
      "Authentication is the ID check at the airport entrance — you prove who you are with a passport (credentials). " +
      "Only after passing this check do agents consult a list to see which lounges you may enter (authorization). " +
      "Spring Security's filter chain is the checkpoint lane every traveller must pass through before boarding any flight (reaching any endpoint)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Authentication vs Authorization",
      explanation:
        "Authentication answers 'Who are you?' and verifies identity via credentials such as a username/password pair or a token. " +
        "Authorization answers 'What are you allowed to do?' and checks permissions only after identity is confirmed. " +
        "Mixing the two is a common design mistake; keeping them separate simplifies both testing and maintenance.",
      code:
`// Authentication: verify identity
// Authorization: check permission — covered in next topic

// Spring Security stores both in the SecurityContext
Authentication auth = SecurityContextHolder
        .getContext().getAuthentication();

String username  = auth.getName();           // who
Collection<?> roles = auth.getAuthorities(); // what they can do`
    },
    {
      step: 2,
      title: "Spring Security Filter Chain",
      explanation:
        "Spring Security adds a DelegatingFilterProxy to the servlet container that routes every request through an ordered chain of Security filters. " +
        "Key filters include UsernamePasswordAuthenticationFilter (handles /login POST), BasicAuthenticationFilter (handles Authorization: Basic header), and ExceptionTranslationFilter (converts access-denied exceptions to HTTP 401/403). " +
        "You configure the chain by exposing a SecurityFilterChain bean in a @Configuration class.",
      code:
`@Configuration
@EnableWebSecurity
public class SecurityConfig {

  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http)
          throws Exception {
    http
      .authorizeHttpRequests(auth -> auth
          .requestMatchers("/public/**").permitAll()
          .anyRequest().authenticated())
      .formLogin(Customizer.withDefaults())
      .httpBasic(Customizer.withDefaults());
    return http.build();
  }
}`
    },
    {
      step: 3,
      title: "UserDetailsService",
      explanation:
        "UserDetailsService has a single method — loadUserByUsername(String username) — that must return a UserDetails object or throw UsernameNotFoundException. " +
        "Spring Security calls this during login to fetch the stored credentials and authorities, then compares them with the submitted password using a PasswordEncoder. " +
        "Implement it to load users from a database, LDAP, or any custom store.",
      code:
`@Service
public class AppUserDetailsService
        implements UserDetailsService {

  @Autowired
  private UserRepository userRepo;

  @Override
  public UserDetails loadUserByUsername(String username) {
    User user = userRepo.findByUsername(username)
        .orElseThrow(() ->
            new UsernameNotFoundException(username));
    return org.springframework.security.core.userdetails.User
        .withUsername(user.getUsername())
        .password(user.getPasswordHash())   // already encoded
        .roles(user.getRole())
        .build();
  }
}`
    },
  ],

  keyTakeaways: [
    "Authentication verifies identity; authorization checks permissions — always in that order.",
    "Spring Security wraps the servlet container with a DelegatingFilterProxy backed by a SecurityFilterChain.",
    "formLogin() enables a built-in /login form; httpBasic() enables Authorization: Basic header authentication.",
    "UserDetailsService.loadUserByUsername() is the single extension point for loading users from any data source.",
    "The authenticated principal is stored in a ThreadLocal SecurityContextHolder for the duration of the request.",
    "PasswordEncoder (e.g. BCryptPasswordEncoder) must be registered as a bean so Spring Security can verify passwords.",
  ],

  practiceQuestions: [
    mcq(
      "auth-mcq1",
      "Which Spring Security filter handles a POST to /login with username and password form fields?",
      [
        "BasicAuthenticationFilter",
        "UsernamePasswordAuthenticationFilter",
        "ExceptionTranslationFilter",
        "SecurityContextPersistenceFilter",
      ],
      "UsernamePasswordAuthenticationFilter",
      "UsernamePasswordAuthenticationFilter intercepts POST /login by default, extracts the username/password form fields, and delegates to the AuthenticationManager to verify credentials."
    ),
    mcq(
      "auth-mcq2",
      "What does UserDetailsService.loadUserByUsername() return when the user is not found?",
      [
        "null",
        "an empty UserDetails object",
        "UsernameNotFoundException",
        "AuthenticationException",
      ],
      "UsernameNotFoundException",
      "The contract requires throwing UsernameNotFoundException (a subtype of AuthenticationException) when the username does not exist; returning null is not allowed and will cause a NullPointerException downstream."
    ),
    coding(
      "auth-coding1",
      "Configure a SecurityFilterChain that permits GET /api/public/** for everyone, requires authentication for all other requests, and enables HTTP Basic auth.",
      `@Configuration
@EnableWebSecurity
public class SecurityConfig {

  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http)
          throws Exception {
    // TODO: permit /api/public/** (GET), authenticate the rest,
    //       enable HTTP Basic
    return http.build();
  }
}`,
      `@Configuration
@EnableWebSecurity
public class SecurityConfig {

  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http)
          throws Exception {
    http
      .authorizeHttpRequests(auth -> auth
          .requestMatchers(HttpMethod.GET, "/api/public/**").permitAll()
          .anyRequest().authenticated())
      .httpBasic(Customizer.withDefaults());
    return http.build();
  }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 2. Authorization
// ─────────────────────────────────────────────
const TOPIC_AUTHORIZATION = {
  id: "authorization",
  title: "Authorization",
  courseId: "java-advanced",
  section: "security",
  prev: "authentication",
  next: "encryption",

  introduction:
    "Authorization controls which authenticated users may access which resources or invoke which operations. " +
    "Spring Security supports two complementary layers: URL-level security (configured in SecurityFilterChain) and method-level security (enabled with @EnableMethodSecurity). " +
    "Permissions are expressed as roles (ROLE_ prefix) or fine-grained authorities (arbitrary strings), both modelled by the GrantedAuthority interface. " +
    "@PreAuthorize accepts Spring Expression Language (SpEL) and is the most flexible annotation for method-level decisions.",

  realWorldAnalogy: {
    title: "Hotel Key Card",
    body:
      "After checking in (authentication), your key card is programmed with specific permissions — your room, the gym, but not the executive lounge. " +
      "Every door reader (method or URL) checks your card against the required permission before unlocking. " +
      "@PreAuthorize is the door reader that evaluates your card at runtime and denies access before the method body even executes."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Roles vs Authorities and GrantedAuthority",
      explanation:
        "A role is a coarse-grained label like ADMIN or USER; Spring Security stores it internally as ROLE_ADMIN. " +
        "An authority is a fine-grained permission string like 'product:write' or 'report:read'. " +
        "Both are represented by the GrantedAuthority interface, so you can mix them freely in the same UserDetails object.",
      code:
`// GrantedAuthority is just a string wrapper
GrantedAuthority roleAdmin =
    new SimpleGrantedAuthority("ROLE_ADMIN");
GrantedAuthority canEdit =
    new SimpleGrantedAuthority("product:write");

// Checking in code (rarely needed — prefer annotations)
Authentication auth =
    SecurityContextHolder.getContext().getAuthentication();
boolean isAdmin = auth.getAuthorities().stream()
    .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));`
    },
    {
      step: 2,
      title: "URL-Level Security with hasRole() / hasAuthority()",
      explanation:
        "Inside authorizeHttpRequests(), requestMatchers() combined with hasRole() or hasAuthority() restricts URL patterns to specific principals. " +
        "hasRole('ADMIN') automatically prepends ROLE_ to match ROLE_ADMIN; hasAuthority('product:write') matches the authority string exactly. " +
        "Rules are evaluated top-to-bottom; the first matching rule wins, so place specific patterns before wildcards.",
      code:
`http.authorizeHttpRequests(auth -> auth
    .requestMatchers("/admin/**")
        .hasRole("ADMIN")               // matches ROLE_ADMIN
    .requestMatchers(HttpMethod.POST, "/products/**")
        .hasAuthority("product:write")  // exact match
    .requestMatchers("/api/**")
        .authenticated()
    .anyRequest().permitAll()
);`
    },
    {
      step: 3,
      title: "Method-Level Security: @PreAuthorize and @Secured",
      explanation:
        "@EnableMethodSecurity on your config class turns on method-level checks. " +
        "@PreAuthorize accepts SpEL expressions evaluated before the method runs, while @Secured accepts a list of role names and is less flexible but simpler. " +
        "@PostAuthorize evaluates after the method and can inspect the return value, useful for ownership checks.",
      code:
`@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig { /* ... */ }

// Service layer
@Service
public class ProductService {

  @PreAuthorize("hasRole('ADMIN') or hasAuthority('product:write')")
  public Product create(Product p) { /* ... */ return p; }

  @PreAuthorize("hasRole('USER') and #id == authentication.name")
  public Product findOwned(String id) { /* ... */ return null; }

  @Secured("ROLE_ADMIN")
  public void delete(Long id) { /* ... */ }
}`
    },
  ],

  keyTakeaways: [
    "Authorization runs after authentication; deny-all by default is the safest baseline.",
    "GrantedAuthority is the common interface for both roles (ROLE_ prefix) and fine-grained authority strings.",
    "hasRole('X') prepends ROLE_ automatically; hasAuthority('X') matches the exact string.",
    "@EnableMethodSecurity activates @PreAuthorize, @PostAuthorize, and @Secured on any Spring bean.",
    "@PreAuthorize SpEL can access method arguments via #paramName and the current user via authentication.",
    "URL-level rules in SecurityFilterChain are a coarse outer gate; method-level annotations are a fine inner gate.",
  ],

  practiceQuestions: [
    mcq(
      "authz-mcq1",
      "Which annotation evaluates a SpEL expression BEFORE a method executes?",
      ["@Secured", "@PostAuthorize", "@PreAuthorize", "@RolesAllowed"],
      "@PreAuthorize",
      "@PreAuthorize runs before the method body using SpEL, allowing access to method parameters and the Authentication object. @PostAuthorize runs after the method and can inspect the return value."
    ),
    mcq(
      "authz-mcq2",
      "What internal role name does Spring Security store when you call roles('ADMIN') on UserDetails?",
      ["ADMIN", "admin", "ROLE_ADMIN", "AUTHORITY_ADMIN"],
      "ROLE_ADMIN",
      "Spring Security's UserDetails builder automatically prepends ROLE_ when you use roles(). This is why hasRole('ADMIN') in expressions matches ROLE_ADMIN stored in authorities."
    ),
    coding(
      "authz-coding1",
      "Annotate a deleteUser(Long id) service method so that only users with the ADMIN role may call it, using @PreAuthorize.",
      `@Service
public class UserService {

  // TODO: restrict deleteUser to ROLE_ADMIN using @PreAuthorize
  public void deleteUser(Long id) {
    // delete logic
  }
}`,
      `@Service
public class UserService {

  @PreAuthorize("hasRole('ADMIN')")
  public void deleteUser(Long id) {
    // delete logic
  }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 3. Encryption Basics
// ─────────────────────────────────────────────
const TOPIC_ENCRYPTION = {
  id: "encryption",
  title: "Encryption Basics",
  courseId: "java-advanced",
  section: "security",
  prev: "authorization",
  next: "secure-coding",

  introduction:
    "Encryption transforms plaintext into ciphertext so that only authorised parties can read the original data. " +
    "Java's Java Cryptography Architecture (JCA) provides a provider-based API — Cipher, KeyGenerator, MessageDigest — that works with any pluggable security provider (SunJCE, Bouncy Castle, etc.). " +
    "Symmetric algorithms like AES use the same key to encrypt and decrypt; asymmetric algorithms like RSA use a public/private key pair. " +
    "For passwords specifically, one-way hashing with BCrypt is preferred over reversible encryption because even a stolen hash cannot be reversed.",

  realWorldAnalogy: {
    title: "Lockbox vs Padlock",
    body:
      "Symmetric encryption (AES) is like a lockbox with one key — whoever holds it can both lock and unlock. " +
      "Asymmetric encryption (RSA) is like a padlock with a matching pair: you publish the open padlock (public key) so anyone can lock a message and send it to you, but only you hold the private key to open it. " +
      "BCrypt for passwords is a one-way shredder — you can confirm a document matches the shreds, but you cannot reconstruct the original."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Symmetric Encryption with AES",
      explanation:
        "AES (Advanced Encryption Standard) is the industry-standard symmetric cipher; Java supports AES-128 and AES-256 out of the box. " +
        "The Cipher class in JCA is the main entry point: you obtain an instance specifying algorithm/mode/padding (e.g. AES/GCM/NoPadding), then call init(), doFinal(). " +
        "GCM mode is preferred over CBC because it provides both confidentiality and integrity (authenticated encryption).",
      code:
`KeyGenerator kg = KeyGenerator.getInstance("AES");
kg.init(256);
SecretKey key = kg.generateKey();

// Encrypt
Cipher enc = Cipher.getInstance("AES/GCM/NoPadding");
enc.init(Cipher.ENCRYPT_MODE, key);
byte[] iv         = enc.getIV();
byte[] ciphertext = enc.doFinal("secret".getBytes());

// Decrypt
Cipher dec = Cipher.getInstance("AES/GCM/NoPadding");
dec.init(Cipher.DECRYPT_MODE, key,
         new GCMParameterSpec(128, iv));
String plain = new String(dec.doFinal(ciphertext));`
    },
    {
      step: 2,
      title: "Asymmetric Encryption with RSA",
      explanation:
        "RSA generates a key pair: the public key encrypts data, the private key decrypts it; only the holder of the private key can read messages. " +
        "In practice RSA is used to exchange a symmetric key (hybrid encryption) rather than to encrypt bulk data, because RSA is significantly slower than AES. " +
        "KeyPairGenerator creates the pair; the Cipher API is identical to the symmetric case apart from using PublicKey/PrivateKey.",
      code:
`KeyPairGenerator kpg = KeyPairGenerator.getInstance("RSA");
kpg.initialize(2048);
KeyPair pair = kpg.generateKeyPair();

// Encrypt with public key
Cipher enc = Cipher.getInstance("RSA/ECB/OAEPWithSHA-256AndMGF1Padding");
enc.init(Cipher.ENCRYPT_MODE, pair.getPublic());
byte[] cipher = enc.doFinal("hello".getBytes());

// Decrypt with private key
Cipher dec = Cipher.getInstance("RSA/ECB/OAEPWithSHA-256AndMGF1Padding");
dec.init(Cipher.DECRYPT_MODE, pair.getPrivate());
System.out.println(new String(dec.doFinal(cipher)));`
    },
    {
      step: 3,
      title: "BCrypt for Password Hashing",
      explanation:
        "Passwords must never be stored as plaintext or with reversible encryption; use a slow, salted one-way hash instead. " +
        "BCrypt builds in a random salt and a configurable work factor so that the hash is intentionally slow, defeating brute-force attacks. " +
        "Spring Security's BCryptPasswordEncoder wraps the BCrypt algorithm; matches() re-hashes the raw password and compares it to the stored hash.",
      code:
`// Spring Security BCryptPasswordEncoder
BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12); // strength 12

String raw    = "myPassword123";
String hashed = encoder.encode(raw);
// hashed looks like: $2a$12$abcdefghijklmnopqrstuuABC...

boolean ok = encoder.matches(raw, hashed); // true
boolean no = encoder.matches("wrong", hashed); // false

// Register as a bean so Spring Security uses it automatically
@Bean
public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
}`
    },
  ],

  keyTakeaways: [
    "Symmetric encryption (AES) uses one shared key; asymmetric (RSA) uses a public/private pair.",
    "JCA's Cipher class is the central API — obtain via getInstance(\"Algorithm/Mode/Padding\").",
    "AES-GCM is preferred over AES-CBC because it also provides integrity (authenticated encryption).",
    "RSA is slow; use it to exchange an AES session key, not to encrypt bulk data (hybrid encryption).",
    "BCrypt is a one-way password hash with a built-in salt and tunable work factor — never use reversible encryption for passwords.",
    "Register BCryptPasswordEncoder as a Spring bean so UserDetailsService and Spring Security share the same encoder.",
  ],

  practiceQuestions: [
    mcq(
      "enc-mcq1",
      "Which AES mode provides both confidentiality AND integrity (authenticated encryption)?",
      ["AES/ECB/PKCS5Padding", "AES/CBC/PKCS5Padding", "AES/GCM/NoPadding", "AES/CFB/NoPadding"],
      "AES/GCM/NoPadding",
      "GCM (Galois/Counter Mode) is an authenticated encryption mode that appends a MAC tag to the ciphertext, preventing tampering. ECB and CBC provide confidentiality only."
    ),
    mcq(
      "enc-mcq2",
      "Why is BCrypt preferred over SHA-256 for storing user passwords?",
      [
        "BCrypt produces shorter hashes",
        "BCrypt is reversible so passwords can be recovered",
        "BCrypt includes a random salt and is intentionally slow, resisting brute force",
        "SHA-256 is not available in Java",
      ],
      "BCrypt includes a random salt and is intentionally slow, resisting brute force",
      "SHA-256 is a fast, general-purpose hash — an attacker with a GPU can compute billions per second. BCrypt's tunable work factor makes each hash computation deliberately slow and the per-password salt defeats rainbow tables."
    ),
    coding(
      "enc-coding1",
      "Use BCryptPasswordEncoder to hash a raw password and then verify that the raw password matches the hash.",
      `import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordDemo {
    public static void main(String[] args) {
        String rawPassword = "secret123";
        // TODO: create encoder, hash the password, verify match
    }
}`,
      `import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordDemo {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String rawPassword = "secret123";
        String hashed = encoder.encode(rawPassword);
        System.out.println("Hash: " + hashed);
        System.out.println("Match: " + encoder.matches(rawPassword, hashed));
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 4. Secure Coding Practices
// ─────────────────────────────────────────────
const TOPIC_SECURE_CODING = {
  id: "secure-coding",
  title: "Secure Coding Practices",
  courseId: "java-advanced",
  section: "security",
  prev: "encryption",
  next: "soap-ws",

  introduction:
    "The OWASP Top 10 is the de-facto checklist of the most critical web application security risks, including SQL Injection, Cross-Site Scripting (XSS), and Cross-Site Request Forgery (CSRF). " +
    "Most vulnerabilities are caused by trusting user input — the primary defence is rigorous input validation, output encoding, and parameterized queries. " +
    "Spring Security provides built-in CSRF protection via a synchronizer token pattern, and many XSS vectors are neutralised by Thymeleaf's automatic HTML escaping. " +
    "Adopting secure coding habits as early as possible in the development cycle is far cheaper than remediating vulnerabilities in production.",

  realWorldAnalogy: {
    title: "Nightclub Bouncer",
    body:
      "Every piece of user input is like a guest trying to enter a nightclub. " +
      "A careless bouncer waves everyone through, letting in troublemakers (malicious SQL, scripts, or forged requests). " +
      "A good bouncer checks ID (validates input), refuses fake IDs (rejects unexpected characters), and uses a guest list (parameterized queries / allow-lists) rather than trying to memorise every possible bad actor."
  },

  conceptSteps: [
    {
      step: 1,
      title: "SQL Injection and Parameterized Queries",
      explanation:
        "SQL injection occurs when user input is concatenated directly into a SQL string, letting attackers inject arbitrary SQL commands. " +
        "The fix is always to use parameterized queries (PreparedStatement in JDBC, named parameters in JPA), which treat input as data, not as SQL syntax. " +
        "ORM frameworks like Hibernate prevent injection by default as long as you use JPQL parameters rather than string concatenation.",
      code:
`// VULNERABLE — never do this
String sql = "SELECT * FROM users WHERE name = '" + input + "'";
// input = "' OR '1'='1" → returns all users

// SAFE — parameterized query (JDBC)
PreparedStatement ps = conn.prepareStatement(
    "SELECT * FROM users WHERE name = ?");
ps.setString(1, input);   // input treated as literal data

// SAFE — Spring Data JPA named parameter
@Query("SELECT u FROM User u WHERE u.name = :name")
List<User> findByName(@Param("name") String name);`
    },
    {
      step: 2,
      title: "Cross-Site Scripting (XSS) and Input Validation",
      explanation:
        "XSS lets attackers inject malicious JavaScript into pages viewed by other users; stored XSS is the most dangerous form. " +
        "Defences include output encoding (HTML-escape all user data before rendering), Content-Security-Policy headers, and allow-list input validation. " +
        "Spring's @Valid with Bean Validation annotations rejects malformed input before it even reaches service logic.",
      code:
`// Bean Validation — reject bad input early
public class CommentRequest {
    @NotBlank
    @Size(max = 500)
    @Pattern(regexp = "[\\w\\s.,!?-]+",
             message = "No HTML or special chars")
    private String text;
}

// Controller
@PostMapping("/comments")
public ResponseEntity<?> addComment(
        @Valid @RequestBody CommentRequest req,
        BindingResult result) {
    if (result.hasErrors()) return ResponseEntity.badRequest().build();
    // safe to proceed
    return ResponseEntity.ok().build();
}`
    },
    {
      step: 3,
      title: "CSRF Attacks and Spring Security CSRF Token",
      explanation:
        "CSRF tricks an authenticated user's browser into submitting a forged request to a trusted site. " +
        "Spring Security's default protection generates a unique CSRF token per session; every state-changing request (POST/PUT/DELETE) must include this token, which an attacker's site cannot read due to the Same-Origin Policy. " +
        "For stateless REST APIs that use JWT bearer tokens CSRF protection is typically disabled because the attacker cannot set the Authorization header.",
      code:
`// Spring Security — CSRF enabled by default for form-based apps
// Thymeleaf automatically injects _csrf hidden field

// Disable CSRF for stateless REST (JWT-based) APIs
http.csrf(csrf -> csrf.disable());

// For form-based apps — Thymeleaf renders this automatically:
// <input type="hidden" name="_csrf" value="abc123token"/>

// Or inject manually in REST controller tests:
mockMvc.perform(post("/transfer")
    .with(csrf())           // MockMvc CSRF support
    .param("amount", "100"))
    .andExpect(status().isOk());`
    },
  ],

  keyTakeaways: [
    "SQL injection is prevented by parameterized queries / PreparedStatement — never concatenate user input into SQL.",
    "XSS is prevented by HTML-encoding output and validating input with allow-lists rather than block-lists.",
    "CSRF is prevented by including a server-generated token in every state-changing request.",
    "Spring Security enables CSRF protection by default; disable it only for truly stateless JWT-based REST APIs.",
    "@Valid + Bean Validation annotations reject malformed input at the controller boundary before it reaches business logic.",
    "Adopt the OWASP Top 10 as a review checklist during code review and security testing.",
  ],

  practiceQuestions: [
    mcq(
      "sec-mcq1",
      "Which technique directly prevents SQL Injection?",
      [
        "Encoding output with HtmlUtils.htmlEscape()",
        "Using PreparedStatement with parameter placeholders",
        "Enabling CSRF tokens in Spring Security",
        "Adding a Content-Security-Policy header",
      ],
      "Using PreparedStatement with parameter placeholders",
      "Parameterized queries (PreparedStatement) treat user input as literal data, not as SQL syntax. This prevents any injected SQL from being interpreted by the database engine."
    ),
    mcq(
      "sec-mcq2",
      "When should you disable Spring Security's built-in CSRF protection?",
      [
        "Whenever the application has user login",
        "For all REST APIs regardless of authentication method",
        "Only for stateless REST APIs that use token-based auth (e.g. JWT bearer tokens)",
        "Never — CSRF must always be enabled",
      ],
      "Only for stateless REST APIs that use token-based auth (e.g. JWT bearer tokens)",
      "CSRF protection defends against cookie-based session hijacking. Stateless APIs authenticated via JWT bearer tokens are not vulnerable because browsers do not automatically attach Authorization headers to cross-origin requests."
    ),
    coding(
      "sec-coding1",
      "Fix the SQL injection vulnerability below by rewriting it with a PreparedStatement.",
      `public User findUser(Connection conn, String username)
        throws SQLException {
    // VULNERABLE — fix this
    String sql = "SELECT * FROM users WHERE username = '"
                 + username + "'";
    Statement stmt = conn.createStatement();
    ResultSet rs = stmt.executeQuery(sql);
    // ... map result
    return null;
}`,
      `public User findUser(Connection conn, String username)
        throws SQLException {
    String sql = "SELECT * FROM users WHERE username = ?";
    PreparedStatement ps = conn.prepareStatement(sql);
    ps.setString(1, username);
    ResultSet rs = ps.executeQuery();
    // ... map result
    return null;
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 5. SOAP Web Services
// ─────────────────────────────────────────────
const TOPIC_SOAP_WS = {
  id: "soap-ws",
  title: "SOAP Web Services",
  courseId: "java-advanced",
  section: "web-services",
  prev: "secure-coding",
  next: "rest-ws-intro",

  introduction:
    "SOAP (Simple Object Access Protocol) is a protocol for exchanging structured information in web services, using XML as its message format and typically HTTP or SMTP as the transport. " +
    "Every SOAP message has a defined envelope structure: an optional Header for metadata (authentication, transaction IDs) and a mandatory Body containing the actual request or response. " +
    "The service contract is described by a WSDL (Web Services Description Language) document that lists every available operation, its inputs, outputs, and the endpoint URL. " +
    "Java's JAX-WS API makes it straightforward to expose a Java class as a SOAP service using @WebService and @WebMethod annotations.",

  realWorldAnalogy: {
    title: "Formal Legal Contract",
    body:
      "SOAP is like a formal legal exchange: every message must follow a strict, agreed-upon format (the envelope), use precise language (XML schema types), and reference a binding contract (WSDL) that both parties signed upfront. " +
      "REST, by contrast, is more like a casual conversation — you can improvise as long as both sides understand HTTP and JSON."
  },

  conceptSteps: [
    {
      step: 1,
      title: "SOAP Envelope Structure",
      explanation:
        "A SOAP message is an XML document with a mandatory Envelope root element containing an optional Header and a mandatory Body. " +
        "The Header carries cross-cutting data like authentication tokens or routing information; the Body carries the actual operation call or response. " +
        "A Fault element inside the Body signals an error and replaces the normal response.",
      code:
`<!-- SOAP 1.1 request envelope -->
<soapenv:Envelope
  xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:tns="http://example.com/hello">

  <soapenv:Header>
    <!-- optional: auth token, transaction ID, etc. -->
  </soapenv:Header>

  <soapenv:Body>
    <tns:sayHello>
      <tns:name>Alice</tns:name>
    </tns:sayHello>
  </soapenv:Body>

</soapenv:Envelope>`
    },
    {
      step: 2,
      title: "WSDL Contract",
      explanation:
        "A WSDL file is an XML document that fully describes a SOAP service: types (XML Schema), messages (input/output), portType (operations), binding (encoding style), and service (endpoint URL). " +
        "Clients use the WSDL to auto-generate proxy stubs with tools like wsimport or the IDE's WSDL importer. " +
        "The WSDL is the contract between service provider and consumer; changing it is a breaking change.",
      code:
`<!-- Abbreviated WSDL structure -->
<definitions name="HelloService"
  targetNamespace="http://example.com/hello"
  xmlns:tns="http://example.com/hello">

  <types> <!-- XML Schema types --> </types>

  <message name="sayHelloRequest">
    <part name="name" type="xsd:string"/>
  </message>

  <portType name="HelloPortType">
    <operation name="sayHello">
      <input  message="tns:sayHelloRequest"/>
      <output message="tns:sayHelloResponse"/>
    </operation>
  </portType>

  <binding  name="HelloBinding" type="tns:HelloPortType"/>
  <service  name="HelloService">
    <port binding="tns:HelloBinding">
      <soap:address location="http://localhost:8080/hello"/>
    </port>
  </service>
</definitions>`
    },
    {
      step: 3,
      title: "JAX-WS Annotations: @WebService and @WebMethod",
      explanation:
        "@WebService marks a class as a SOAP endpoint and triggers the JAX-WS runtime to generate the WSDL automatically (code-first approach). " +
        "@WebMethod marks individual methods as SOAP operations; methods without this annotation are not exposed. " +
        "@WebParam names the input parameters in the generated WSDL/XML schema.",
      code:
`import jakarta.jws.WebMethod;
import jakarta.jws.WebParam;
import jakarta.jws.WebService;

@WebService(serviceName = "HelloService")
public class HelloServiceImpl {

  @WebMethod(operationName = "sayHello")
  public String sayHello(
          @WebParam(name = "name") String name) {
    return "Hello, " + name + "!";
  }

  // Not annotated with @WebMethod — not exposed via SOAP
  public String internalHelper() { return "private"; }
}`
    },
  ],

  keyTakeaways: [
    "SOAP uses XML envelopes with Header (metadata) and Body (payload); errors appear as Fault elements in the Body.",
    "WSDL is the machine-readable contract describing operations, types, and endpoint; clients generate stubs from it.",
    "JAX-WS @WebService exposes a class as a SOAP endpoint; @WebMethod selects which methods are operations.",
    "@WebParam customises the XML parameter name in the generated WSDL schema.",
    "SOAP is preferred in enterprise environments requiring formal contracts, transactions, and WS-Security.",
    "Unlike REST, SOAP is transport-agnostic and can run over HTTP, SMTP, JMS, or any other carrier.",
  ],

  practiceQuestions: [
    mcq(
      "soap-mcq1",
      "Which part of a SOAP envelope contains the actual request or response payload?",
      ["Header", "Envelope", "Body", "Binding"],
      "Body",
      "The Body element is mandatory and contains the actual operation call (request) or result (response). The Header is optional and carries metadata. Fault elements inside the Body signal errors."
    ),
    mcq(
      "soap-mcq2",
      "Which JAX-WS annotation marks a Java method as an exposed SOAP operation?",
      ["@SoapOperation", "@WebEndpoint", "@WebMethod", "@Endpoint"],
      "@WebMethod",
      "@WebMethod tells the JAX-WS runtime to include this method as an operation in the generated WSDL. Methods without @WebMethod on a @WebService class are treated as internal and not exposed."
    ),
    coding(
      "soap-coding1",
      "Create a JAX-WS SOAP service class called CalculatorService with one exposed method add(int a, int b) that returns their sum.",
      `import jakarta.jws.*;

// TODO: annotate class as a WebService named "CalculatorService"
public class CalculatorService {

  // TODO: expose add as a WebMethod
  public int add(int a, int b) {
    return a + b;
  }
}`,
      `import jakarta.jws.*;

@WebService(serviceName = "CalculatorService")
public class CalculatorService {

  @WebMethod(operationName = "add")
  public int add(
          @WebParam(name = "a") int a,
          @WebParam(name = "b") int b) {
    return a + b;
  }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 6. REST Web Services
// ─────────────────────────────────────────────
const TOPIC_REST_WS_INTRO = {
  id: "rest-ws-intro",
  title: "REST Web Services",
  courseId: "java-advanced",
  section: "web-services",
  prev: "soap-ws",
  next: "wsdl",

  introduction:
    "REST (Representational State Transfer) is an architectural style, not a protocol, that uses HTTP as its uniform interface for building web services. " +
    "Resources are identified by URIs, and clients interact with them using standard HTTP methods: GET (read), POST (create), PUT/PATCH (update), DELETE (remove). " +
    "JSON has become the default data format because it is compact, human-readable, and natively supported by JavaScript clients. " +
    "Spring Boot makes building REST APIs straightforward with @RestController, which combines @Controller and @ResponseBody, automatically serialising return values to JSON via Jackson.",

  realWorldAnalogy: {
    title: "Restaurant Menu",
    body:
      "A REST API is like a restaurant menu — each item (resource URI) is clearly named and you interact with it using a small set of universal actions: order (POST), view (GET), update order (PUT), cancel (DELETE). " +
      "You do not need to read a 50-page legal contract (WSDL) before ordering; the menu and HTTP verbs are your contract."
  },

  conceptSteps: [
    {
      step: 1,
      title: "REST vs SOAP Comparison",
      explanation:
        "SOAP is a rigid protocol with mandatory XML envelopes and a WSDL contract; REST is a flexible style that uses whatever HTTP already provides. " +
        "REST is stateless — every request must contain all the information needed to process it, with no server-side session state. " +
        "SOAP excels in enterprise scenarios requiring formal contracts, built-in error handling (Fault), and WS-Security; REST excels in public APIs and microservices where simplicity and performance matter.",
      code:
`// Quick comparison

// SOAP — XML-only, WSDL contract, stateful possible
POST /HelloService HTTP/1.1
Content-Type: text/xml
<soapenv:Envelope>...</soapenv:Envelope>

// REST — any format (usually JSON), no required contract
GET  /api/users/42        HTTP/1.1   → 200 { "id":42, "name":"Alice" }
POST /api/users           HTTP/1.1   → 201 { "id":99 }
PUT  /api/users/42        HTTP/1.1   → 200 { "id":42, "name":"Bob"   }
DELETE /api/users/42      HTTP/1.1   → 204`
    },
    {
      step: 2,
      title: "HTTP as the Protocol: Methods and Status Codes",
      explanation:
        "RESTful APIs map CRUD operations to HTTP verbs: GET (safe, idempotent read), POST (create, not idempotent), PUT (full update, idempotent), PATCH (partial update), DELETE (idempotent). " +
        "HTTP status codes communicate the outcome: 2xx success, 3xx redirect, 4xx client error (400 Bad Request, 404 Not Found, 401 Unauthorized, 403 Forbidden), 5xx server error. " +
        "Returning the correct status code is as important as the response body.",
      code:
`@RestController
@RequestMapping("/api/users")
public class UserController {

  @GetMapping("/{id}")
  public ResponseEntity<User> getUser(@PathVariable Long id) {
    return userService.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build()); // 404
  }

  @PostMapping
  public ResponseEntity<User> create(@RequestBody User u) {
    User saved = userService.save(u);
    return ResponseEntity.status(201).body(saved); // 201 Created
  }
}`
    },
    {
      step: 3,
      title: "JSON as Default Format and Spring Boot REST",
      explanation:
        "Spring Boot auto-configures Jackson as the JSON serialiser; any object returned from a @RestController method is automatically converted to JSON. " +
        "The @RequestBody annotation deserialises the incoming JSON request body into a Java object, and @ResponseBody (implicit in @RestController) serialises the return value. " +
        "Content negotiation via the Accept header lets clients request XML instead of JSON when the server supports it.",
      code:
`// DTO — Jackson serialises/deserialises automatically
public class ProductDTO {
    private Long   id;
    private String name;
    private double price;
    // getters + setters (or use @Data with Lombok)
}

// Controller — no extra config needed
@RestController
@RequestMapping("/api/products")
public class ProductController {

  @GetMapping("/{id}")
  public ProductDTO get(@PathVariable Long id) {
    return productService.findById(id); // → JSON automatically
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public ProductDTO create(@RequestBody ProductDTO dto) {
    return productService.save(dto);
  }
}`
    },
  ],

  keyTakeaways: [
    "REST is an architectural style using HTTP uniformly; SOAP is a protocol with mandatory XML envelopes.",
    "REST is stateless — every HTTP request carries all information; no server-side session state is maintained.",
    "HTTP verbs map to CRUD: GET=read, POST=create, PUT=full-update, PATCH=partial-update, DELETE=remove.",
    "HTTP status codes are part of the API contract: 201 for created resources, 404 for missing ones, 400 for bad input.",
    "@RestController = @Controller + @ResponseBody; Jackson auto-serialises return values to JSON.",
    "Content negotiation allows the same endpoint to serve JSON or XML based on the client's Accept header.",
  ],

  practiceQuestions: [
    mcq(
      "rest-mcq1",
      "Which HTTP method is idempotent and used to fully replace an existing resource?",
      ["POST", "PATCH", "GET", "PUT"],
      "PUT",
      "PUT replaces the entire resource at the given URI and is idempotent — calling it multiple times with the same payload produces the same result. POST creates a new resource and is not idempotent. PATCH partially updates."
    ),
    mcq(
      "rest-mcq2",
      "What HTTP status code should a REST API return when a new resource is successfully created?",
      ["200 OK", "201 Created", "202 Accepted", "204 No Content"],
      "201 Created",
      "201 Created indicates that the request succeeded and a new resource was created. The Location response header typically points to the new resource's URI. 200 OK is for successful reads or updates, not resource creation."
    ),
    coding(
      "rest-coding1",
      "Write a Spring Boot REST controller with GET /api/books/{id} returning a Book DTO and POST /api/books returning 201 with the saved Book.",
      `@RestController
@RequestMapping("/api/books")
public class BookController {

  // TODO: GET /api/books/{id} → 200 with Book or 404
  // TODO: POST /api/books    → 201 with saved Book
}`,
      `@RestController
@RequestMapping("/api/books")
public class BookController {

  @Autowired private BookService bookService;

  @GetMapping("/{id}")
  public ResponseEntity<Book> get(@PathVariable Long id) {
    return bookService.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
  }

  @PostMapping
  public ResponseEntity<Book> create(@RequestBody Book book) {
    Book saved = bookService.save(book);
    return ResponseEntity.status(HttpStatus.CREATED).body(saved);
  }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 7. WSDL Basics
// ─────────────────────────────────────────────
const TOPIC_WSDL = {
  id: "wsdl",
  title: "WSDL Basics",
  courseId: "java-advanced",
  section: "web-services",
  prev: "rest-ws-intro",
  next: "json-processing",

  introduction:
    "WSDL (Web Services Description Language) is an XML-based contract that completely describes a SOAP web service so that clients can understand and call it without prior knowledge. " +
    "A WSDL document has five key sections: types (XML Schema), message (input/output payloads), portType (abstract operations), binding (encoding and transport details), and service (concrete endpoint URL). " +
    "Two development approaches exist: contract-first (write the WSDL first, generate Java stubs) and code-first (annotate Java with JAX-WS, generate WSDL automatically). " +
    "The JDK ships wsimport to generate client-side proxy classes from a remote or local WSDL.",

  realWorldAnalogy: {
    title: "Electrical Appliance Datasheet",
    body:
      "A WSDL is like the technical datasheet for an electrical appliance: it tells you the plug type (binding/transport), the supported voltage and frequencies (data types), which functions the device performs (operations/portType), and where to plug it in (service endpoint). " +
      "wsimport is the factory that reads the datasheet and manufactures a compatible adapter (proxy stub) so your code can plug in without knowing the internal wiring."
  },

  conceptSteps: [
    {
      step: 1,
      title: "WSDL Document Structure",
      explanation:
        "A WSDL is built from five sections in order: types defines XML Schema data types; message defines named input/output payloads using those types; portType groups operations (each with input/output messages) abstractly; binding specifies whether to use SOAP 1.1/1.2 and document or RPC style; service assigns a concrete URL to a port that implements the binding.",
      code:
`<definitions targetNamespace="http://calc.example.com">

  <!-- 1. types: XML Schema -->
  <types>
    <xs:schema>
      <xs:element name="addRequest">
        <xs:complexType>
          <xs:sequence>
            <xs:element name="a" type="xs:int"/>
            <xs:element name="b" type="xs:int"/>
          </xs:sequence>
        </xs:complexType>
      </xs:element>
    </xs:schema>
  </types>

  <!-- 2. message  3. portType  4. binding  5. service -->
  <!-- (omitted for brevity — see full WSDL example) -->
</definitions>`
    },
    {
      step: 2,
      title: "Contract-First vs Code-First Development",
      explanation:
        "In contract-first development you write the WSDL manually (or with a schema-first tool), then run wsimport to generate Java interfaces and stub classes; the contract is immutable and shared upfront. " +
        "In code-first development you annotate a Java class with @WebService/@WebMethod and let JAX-WS generate the WSDL at deploy time; this is faster to start but the generated WSDL can be harder to control precisely. " +
        "Enterprise integrations typically prefer contract-first because multiple teams can work against the same WSDL independently.",
      code:
`// Code-first: JAX-WS generates WSDL from annotations
@WebService
public class CalcServiceImpl {
    @WebMethod
    public int add(int a, int b) { return a + b; }
}
// WSDL auto-published at: http://host:8080/CalcService?wsdl

// Contract-first: generate Java from existing WSDL
// Run in terminal:
// wsimport -keep -verbose http://host:8080/CalcService?wsdl
// → generates CalcService.java, CalcServiceImplService.java, etc.`
    },
    {
      step: 3,
      title: "wsimport Tool and Generated Client Stubs",
      explanation:
        "wsimport (shipped with the JDK) reads a WSDL URL or file and generates a set of Java source files: a service class (extends javax.xml.ws.Service), a port interface, and all request/response wrapper classes. " +
        "You call the generated service class to obtain a port, then invoke methods on that port as if they were local Java calls — wsimport hides all XML marshalling. " +
        "In modern Spring projects, Spring-WS or Apache CXF usually replace the raw wsimport workflow, but the WSDL contract remains the same.",
      code:
`// After running wsimport against CalcService.wsdl:
// Generated: CalcServiceImplService.java, CalcServiceImpl.java

CalcServiceImplService svc =
    new CalcServiceImplService();           // locates endpoint from WSDL
CalcServiceImpl port = svc.getCalcServiceImplPort();

int result = port.add(3, 4);              // looks like a local call
System.out.println("3 + 4 = " + result); // → 3 + 4 = 7

// Under the hood wsimport generated:
// - XML marshalling of AddRequest { a=3, b=4 }
// - HTTP POST of SOAP envelope
// - Unmarshalling of AddResponse`
    },
  ],

  keyTakeaways: [
    "WSDL has five sections: types, message, portType, binding, and service — each builds on the previous.",
    "portType is the abstract interface (what operations exist); binding maps it to a concrete protocol (SOAP 1.1/1.2).",
    "Contract-first: write WSDL first, generate Java stubs with wsimport — preferred for cross-team integrations.",
    "Code-first: annotate Java with JAX-WS, auto-generate WSDL — faster prototyping but less control.",
    "wsimport generates a service class and port interface that hide all XML/SOAP details from the caller.",
    "Changing a WSDL is a breaking change for all existing clients; version WSDL namespaces to manage evolution.",
  ],

  practiceQuestions: [
    mcq(
      "wsdl-mcq1",
      "Which WSDL section specifies the concrete URL where the SOAP service is accessible?",
      ["portType", "binding", "message", "service"],
      "service",
      "The <service> element assigns physical endpoint URLs (via <port> child elements) to the abstract binding. portType defines abstract operations, binding maps them to a protocol, and message defines payloads."
    ),
    mcq(
      "wsdl-mcq2",
      "What JDK tool generates Java client stubs from a WSDL file or URL?",
      ["javac", "wsimport", "xjc", "jaxb2"],
      "wsimport",
      "wsimport is bundled with the JDK (java.xml.ws module) and parses a WSDL to generate Java service classes, port interfaces, and XML binding classes that hide all SOAP marshalling from the caller."
    ),
    coding(
      "wsdl-coding1",
      "Given wsimport has already generated HelloService and HelloPortType from a WSDL, write the code to call the sayHello(String name) method.",
      `// Generated classes available: HelloService, HelloPortType
// TODO: create service, get port, call sayHello("World")`,
      `HelloService service = new HelloService();
HelloPortType port = service.getHelloPort();
String response = port.sayHello("World");
System.out.println(response); // e.g. "Hello, World!"`
    ),
  ],
};

// ─────────────────────────────────────────────
// 8. JSON Processing
// ─────────────────────────────────────────────
const TOPIC_JSON_PROCESSING = {
  id: "json-processing",
  title: "JSON Processing",
  courseId: "java-advanced",
  section: "web-services",
  prev: "wsdl",
  next: "reflection",

  introduction:
    "JSON (JavaScript Object Notation) is the dominant data interchange format for REST APIs due to its simplicity and human readability. " +
    "Jackson is the de-facto standard Java JSON library and is auto-configured by Spring Boot; its central class, ObjectMapper, converts between Java objects and JSON strings via readValue() and writeValueAsString(). " +
    "For dynamic or unknown JSON structures, Jackson's JsonNode provides a tree-model API. " +
    "Google's Gson is a popular alternative with a simpler API; for high-throughput scenarios the Jackson Streaming API processes JSON token by token without building an object graph.",

  realWorldAnalogy: {
    title: "Language Interpreter",
    body:
      "Jackson's ObjectMapper is like a simultaneous interpreter at the UN: when your Java application speaks (writes), the interpreter translates it into JSON for the outside world; when the outside world speaks (sends JSON), the interpreter translates it back into Java objects your code understands. " +
      "JsonNode is a notepad the interpreter uses when the speaker's language is unknown — the interpreter writes everything down first and lets you look up any phrase later."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Jackson ObjectMapper: readValue and writeValueAsString",
      explanation:
        "ObjectMapper is thread-safe and should be shared (singleton) across the application. " +
        "writeValueAsString(Object) serialises a Java object to a JSON string; readValue(String, Class) deserialises a JSON string back into the specified type. " +
        "Jackson maps Java fields/getters to JSON keys by default; @JsonProperty customises names and @JsonIgnore excludes fields.",
      code:
`ObjectMapper mapper = new ObjectMapper();

// Serialise Java → JSON
Product p = new Product(1L, "Laptop", 999.99);
String json = mapper.writeValueAsString(p);
// → {"id":1,"name":"Laptop","price":999.99}

// Deserialise JSON → Java
String src = "{\"id\":2,\"name\":\"Phone\",\"price\":599.99}";
Product p2 = mapper.readValue(src, Product.class);
System.out.println(p2.getName()); // Phone

// List of objects
List<Product> list = mapper.readValue(
    "[{\"id\":1},{\"id\":2}]",
    new TypeReference<List<Product>>() {});`
    },
    {
      step: 2,
      title: "JsonNode Tree Model for Dynamic JSON",
      explanation:
        "When the JSON structure is unknown at compile time, readTree() parses it into a JsonNode hierarchy. " +
        "JsonNode.get(\"fieldName\") navigates the tree; .asText(), .asInt(), .asDouble() extract typed values. " +
        "ArrayNode and ObjectNode are mutable subclasses that let you build JSON programmatically without a corresponding POJO.",
      code:
`String raw = "{\"user\":\"alice\",\"scores\":[10,20,30]}";
JsonNode root = mapper.readTree(raw);

String user   = root.get("user").asText();   // "alice"
JsonNode arr  = root.get("scores");
int first     = arr.get(0).asInt();          // 10

// Build JSON programmatically
ObjectNode node = mapper.createObjectNode();
node.put("status", "ok");
node.put("count", 3);
ArrayNode items = node.putArray("items");
items.add("a").add("b").add("c");
System.out.println(mapper.writeValueAsString(node));
// {"status":"ok","count":3,"items":["a","b","c"]}`
    },
    {
      step: 3,
      title: "Gson Alternative and Jackson Streaming API",
      explanation:
        "Google's Gson converts objects to/from JSON with a similar API: new Gson().toJson(obj) serialises, gson.fromJson(json, Type.class) deserialises — no annotations required for simple cases. " +
        "The Jackson Streaming API (JsonParser / JsonGenerator) processes tokens one at a time without loading the entire document into memory, making it ideal for very large JSON payloads. " +
        "Use ObjectMapper for most cases, Gson when you prefer a dependency-free API, and streaming only when memory or performance is critical.",
      code:
`// Gson example
Gson gson = new Gson();
String json = gson.toJson(new Product(1L, "TV", 299.0));
Product p   = gson.fromJson(json, Product.class);

// Jackson Streaming — parse large JSON without full object graph
JsonFactory factory = new JsonFactory();
try (JsonParser jp = factory.createParser(
        "{\"id\":1,\"name\":\"Cup\"}")) {
  while (jp.nextToken() != null) {
    if (jp.getCurrentName() != null) {
      System.out.println(jp.getCurrentName()
              + " = " + jp.nextTextValue());
    }
  }
}`
    },
  ],

  keyTakeaways: [
    "Jackson ObjectMapper is the standard Spring Boot JSON library; create it as a singleton and reuse it.",
    "writeValueAsString() serialises Java to JSON; readValue() deserialises JSON to Java — both throw JsonProcessingException.",
    "Use TypeReference<List<T>>() when deserialising generic collections to preserve type information at runtime.",
    "JsonNode / readTree() handles dynamic or schema-less JSON without requiring a matching POJO.",
    "Gson offers a simpler zero-configuration API as an alternative; prefer Jackson in Spring Boot apps since it is already on the classpath.",
    "The Jackson Streaming API (JsonParser/JsonGenerator) is the most memory-efficient option for very large JSON documents.",
  ],

  practiceQuestions: [
    mcq(
      "json-mcq1",
      "Which Jackson method serialises a Java object into a JSON string?",
      ["readValue()", "readTree()", "writeValueAsString()", "toJson()"],
      "writeValueAsString()",
      "ObjectMapper.writeValueAsString(Object) converts any Java object to its JSON string representation. readValue() does the reverse. toJson() is a Gson method, not Jackson."
    ),
    mcq(
      "json-mcq2",
      "What should you use with ObjectMapper.readValue() to correctly deserialise a JSON array into a List<Product>?",
      [
        "List.class",
        "new TypeReference<List<Product>>() {}",
        "Product[].class and convert to list",
        "CollectionType.forClass(Product.class)",
      ],
      "new TypeReference<List<Product>>() {}",
      "Due to Java's type erasure, generic types like List<Product> lose their type parameter at runtime. TypeReference captures the full generic type via an anonymous subclass so Jackson can deserialise each element correctly."
    ),
    coding(
      "json-coding1",
      "Use Jackson ObjectMapper to serialise a User(id=1, name='Alice') object to JSON and then deserialise it back to a User object.",
      `import com.fasterxml.jackson.databind.ObjectMapper;

public class JsonDemo {
    record User(long id, String name) {}

    public static void main(String[] args) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        User user = new User(1L, "Alice");
        // TODO: serialise to JSON string, print it,
        //       then deserialise back and print the name
    }
}`,
      `import com.fasterxml.jackson.databind.ObjectMapper;

public class JsonDemo {
    record User(long id, String name) {}

    public static void main(String[] args) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        User user = new User(1L, "Alice");

        String json = mapper.writeValueAsString(user);
        System.out.println(json); // {"id":1,"name":"Alice"}

        User restored = mapper.readValue(json, User.class);
        System.out.println(restored.name()); // Alice
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const ADV_JAVA_PART8A = {
  "java-advanced::security::authentication":      TOPIC_AUTHENTICATION,
  "java-advanced::security::authorization":       TOPIC_AUTHORIZATION,
  "java-advanced::security::encryption":          TOPIC_ENCRYPTION,
  "java-advanced::security::secure-coding":       TOPIC_SECURE_CODING,
  "java-advanced::web-services::soap-ws":         TOPIC_SOAP_WS,
  "java-advanced::web-services::rest-ws-intro":   TOPIC_REST_WS_INTRO,
  "java-advanced::web-services::wsdl":            TOPIC_WSDL,
  "java-advanced::web-services::json-processing": TOPIC_JSON_PROCESSING,
};
