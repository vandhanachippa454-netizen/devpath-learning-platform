// topicsSpringBootAdvanced_part1b.js — Spring Boot Advanced: Section 3 (Security Advanced)
const mcq = (id, question, options, answer, explanation) => ({ type: "mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type: "coding", id, question, starterCode, sampleSolution });

// ─────────────────────────────────────────────
// SECTION 3 — sba-security — Security Advanced
// ─────────────────────────────────────────────

// 1. JWT Authentication
const TOPIC_JWT_AUTH = {
  id: "jwt-authentication",
  title: "JWT Authentication",
  courseId: "spring-boot-advanced",
  section: "sba-security",
  prev: "gateway-api",
  next: "oauth2",

  introduction:
    "JSON Web Token (JWT) authentication replaces server-side sessions with a self-contained, cryptographically signed token that travels with every HTTP request. " +
    "When a user logs in successfully, the server generates a JWT — a Base64URL-encoded string in three dot-separated parts: header, payload, and signature. " +
    "The header declares the algorithm (typically HS256 or RS256), the payload carries claims such as subject, roles, and expiry, and the signature ensures the token has not been tampered with. " +
    "The client stores the token (usually in memory or localStorage) and sends it as a Bearer token in the Authorization header on every subsequent request. " +
    "The server validates the signature and extracts claims without any database lookup, making JWT ideal for stateless, horizontally-scalable microservices. " +
    "Spring Security integrates JWT through a custom OncePerRequestFilter that intercepts requests, validates the token, and populates the SecurityContext.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Concert Wristband",
    body:
      "Think of JWT as a tamper-evident wristband at a music festival.\n\n" +
      "At the gate (login endpoint) you present your ticket (credentials). The security team verifies you, then prints a wristband (JWT) with your name, age-verified status, and VIP tier encoded directly on it — no database lookup needed later.\n\n" +
      "Every time you try to enter a stage area (protected endpoint), the staff at that entrance simply glances at the wristband (validates the JWT signature) and reads your access level from it (extracts claims). " +
      "The wristband is time-limited — it expires at midnight (token expiry). Nobody can forge the wristband because it has a special holographic seal (HMAC/RSA signature).\n\n" +
      "Key insight: the festival staff do not need to call HQ each time — everything they need is on the wristband."
  },

  conceptSteps: [
    {
      step: 1,
      title: "JwtUtil — Generate and Validate Tokens",
      explanation:
        "JwtUtil is a utility bean that handles token creation and validation using the jjwt library. " +
        "generateToken() encodes the username, issued-at time, expiry, and optional claims into a signed JWT string. " +
        "validateToken() verifies the signature and checks expiry in one step. " +
        "extractClaims() uses the Jwts.parserBuilder() to decode the payload without any network call.",
      code:
`import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;
import java.security.Key;
import java.util.Date;
import java.util.Map;
import java.util.function.Function;

@Component
public class JwtUtil {

    // Use a 256-bit secret key — store in application.properties in production
    private static final String SECRET = "myVeryLongSecretKeyThatIsAtLeast256BitsLong!";
    private static final long EXPIRATION_MS = 1000 * 60 * 60; // 1 hour

    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(SECRET.getBytes());
    }

    // ── Generate a token for a given username and extra claims ──
    public String generateToken(String username, Map<String, Object> extraClaims) {
        return Jwts.builder()
            .setClaims(extraClaims)
            .setSubject(username)
            .setIssuedAt(new Date())
            .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_MS))
            .signWith(getSigningKey(), SignatureAlgorithm.HS256)
            .compact();
    }

    // ── Extract all claims from the token ──
    public Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
            .setSigningKey(getSigningKey())
            .build()
            .parseClaimsJws(token)
            .getBody();
    }

    // ── Generic claim extractor ──
    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        return claimsResolver.apply(extractAllClaims(token));
    }

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    // ── Validate token: signature + expiry ──
    public boolean validateToken(String token, String expectedUsername) {
        try {
            String username = extractUsername(token);
            boolean notExpired = extractExpiration(token).after(new Date());
            return username.equals(expectedUsername) && notExpired;
        } catch (JwtException | IllegalArgumentException e) {
            return false; // tampered, malformed, or expired
        }
    }
}`
    },
    {
      step: 2,
      title: "JwtAuthenticationFilter — Intercept Every Request",
      explanation:
        "JwtAuthenticationFilter extends OncePerRequestFilter so it runs exactly once per request (never twice even with includes/forwards). " +
        "It extracts the Bearer token from the Authorization header, validates it with JwtUtil, loads the UserDetails, and — if valid — sets an authenticated UsernamePasswordAuthenticationToken into the SecurityContextHolder. " +
        "Spring Security's downstream filters then see an authenticated principal and allow access to protected endpoints.",
      code:
`import jakarta.servlet.FilterChain;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final UserDetailsService userDetailsService;

    public JwtAuthenticationFilter(JwtUtil jwtUtil, UserDetailsService userDetailsService) {
        this.jwtUtil = jwtUtil;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws java.io.IOException, jakarta.servlet.ServletException {

        // 1. Extract the Authorization header
        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response); // no JWT — move on
            return;
        }

        // 2. Parse the token (strip "Bearer ")
        String jwt = authHeader.substring(7);
        String username = jwtUtil.extractUsername(jwt);

        // 3. Only authenticate if not already authenticated
        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            UserDetails userDetails = userDetailsService.loadUserByUsername(username);

            if (jwtUtil.validateToken(jwt, userDetails.getUsername())) {
                // 4. Build an authenticated token and set it in the context
                UsernamePasswordAuthenticationToken authToken =
                    new UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities());
                authToken.setDetails(
                    new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        filterChain.doFilter(request, response); // always continue the chain
    }
}`
    },
    {
      step: 3,
      title: "SecurityConfig — Stateless Session + Filter Registration",
      explanation:
        "For JWT-based APIs you must disable CSRF (no browser form submissions), set session creation to STATELESS, and register the JwtAuthenticationFilter before UsernamePasswordAuthenticationFilter. " +
        "The /auth/login endpoint must be public so unauthenticated users can obtain a token. " +
        "All other endpoints require authentication.",
      code:
`@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final UserDetailsService userDetailsService;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthFilter,
                          UserDetailsService userDetailsService) {
        this.jwtAuthFilter = jwtAuthFilter;
        this.userDetailsService = userDetailsService;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())          // stateless API — no CSRF needed
            .sessionManagement(sm -> sm
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // no HttpSession
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/auth/**").permitAll()   // login/register are public
                .anyRequest().authenticated()
            )
            .authenticationProvider(authenticationProvider())
            // Run our JWT filter before Spring's username/password filter
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config)
            throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}`
    },
    {
      step: 4,
      title: "Auth Controller — Login → JWT Token Flow",
      explanation:
        "The complete token flow: (1) Client POSTs credentials to /auth/login. " +
        "(2) AuthController authenticates via AuthenticationManager. " +
        "(3) On success, JwtUtil.generateToken() creates a signed JWT. " +
        "(4) The token is returned in the response body. " +
        "(5) For all subsequent requests the client sends: Authorization: Bearer <token>. " +
        "(6) JwtAuthenticationFilter validates the token and populates the SecurityContext.",
      code:
`@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserDetailsService userDetailsService;

    public AuthController(AuthenticationManager authenticationManager,
                          JwtUtil jwtUtil,
                          UserDetailsService userDetailsService) {
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.userDetailsService = userDetailsService;
    }

    // POST /auth/login  { "username": "alice", "password": "secret" }
    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody LoginRequest request) {
        // Step 1: authenticate — throws AuthenticationException if invalid
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.getUsername(), request.getPassword()));

        // Step 2: load full UserDetails to extract authorities
        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getUsername());

        // Step 3: generate JWT
        Map<String, Object> claims = new HashMap<>();
        claims.put("roles", userDetails.getAuthorities().toString());
        String token = jwtUtil.generateToken(userDetails.getUsername(), claims);

        // Step 4: return token to client
        return ResponseEntity.ok(Map.of("token", token));
    }
}

// ── Subsequent requests use the token ──
// GET /api/users
// Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
//
// JwtAuthenticationFilter intercepts → validates → sets SecurityContext
// Controller receives request with authenticated principal`
    }
  ],

  keyTakeaways: [
    "JWT is stateless — the server holds no session; all user info lives in the signed token.",
    "JwtUtil handles generateToken(), validateToken(), and extractClaims() using the jjwt library.",
    "JwtAuthenticationFilter extends OncePerRequestFilter to intercept requests and set the SecurityContext.",
    "SecurityConfig must set SessionCreationPolicy.STATELESS and disable CSRF for REST APIs.",
    "Register the JWT filter with addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class).",
    "Store the signing secret in application.properties / environment variables, never hardcoded.",
    "Always validate both the signature and the expiry when accepting a token."
  ],

  practiceQuestions: [
    mcq(
      "jwt-auth-mcq-1",
      "Which Spring Security class must JwtAuthenticationFilter extend so the filter runs exactly once per HTTP request?",
      [
        "GenericFilterBean",
        "OncePerRequestFilter",
        "BasicAuthenticationFilter",
        "AbstractAuthenticationProcessingFilter"
      ],
      1,
      "OncePerRequestFilter guarantees the filter is invoked only once per request dispatched to a servlet, even if the request goes through forward/include dispatchers. It is the correct base class for JWT validation filters."
    ),
    coding(
      "jwt-auth-coding-1",
      "Implement a JwtUtil method `isTokenExpired(String token)` that returns true if the token's expiration date is before the current time. Then implement `generateToken(String username)` that sets a 30-minute expiry and signs with HS256.",
      `import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import java.security.Key;
import java.util.Date;

public class JwtUtil {
    private static final String SECRET = "mySecretKeyThatIsAtLeast256BitsLongForHS256";
    private static final long EXPIRY_MS = 1000 * 60 * 30; // 30 minutes

    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(SECRET.getBytes());
    }

    // TODO: implement isTokenExpired(String token)

    // TODO: implement generateToken(String username)
}`,
      `import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import java.security.Key;
import java.util.Date;

public class JwtUtil {
    private static final String SECRET = "mySecretKeyThatIsAtLeast256BitsLongForHS256";
    private static final long EXPIRY_MS = 1000 * 60 * 30; // 30 minutes

    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(SECRET.getBytes());
    }

    private Date extractExpiration(String token) {
        return Jwts.parserBuilder()
            .setSigningKey(getSigningKey())
            .build()
            .parseClaimsJws(token)
            .getBody()
            .getExpiration();
    }

    public boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    public String generateToken(String username) {
        return Jwts.builder()
            .setSubject(username)
            .setIssuedAt(new Date())
            .setExpiration(new Date(System.currentTimeMillis() + EXPIRY_MS))
            .signWith(getSigningKey(), SignatureAlgorithm.HS256)
            .compact();
    }
}`
    )
  ]
};

// 2. OAuth2
const TOPIC_OAUTH2 = {
  id: "oauth2",
  title: "OAuth2",
  courseId: "spring-boot-advanced",
  section: "sba-security",
  prev: "jwt-authentication",
  next: "rbac",

  introduction:
    "OAuth2 is an authorization framework that allows a third-party application to obtain limited access to a protected resource on behalf of a user, without exposing the user's credentials. " +
    "Rather than sharing a password, the resource owner (user) grants an access token to the client application via an Authorization Server (e.g. Google, Okta, Keycloak, or your own Spring Authorization Server). " +
    "Spring Security provides first-class OAuth2 support through two distinct roles: the Resource Server (your API that validates tokens) and the OAuth2 Client (your app that initiates the OAuth2 flow). " +
    "For most microservice scenarios you configure a Resource Server that accepts JWT bearer tokens issued by a trusted Authorization Server. " +
    "Spring Security auto-configures a JWT decoder when you provide the issuer URI, and validates every inbound token's signature, audience, and expiry automatically. " +
    "@PreAuthorize lets you guard methods with scope checks like hasAuthority('SCOPE_read:users').",

  realWorldAnalogy: {
    title: "Real-World Analogy: Hotel Key Card via Concierge",
    body:
      "Imagine you arrive at a hotel (Resource Server) but you booked through a travel agency (Authorization Server — e.g. Google).\n\n" +
      "Instead of giving the hotel your travel agency password, the agency prints a special limited-access card (access token) that says: 'This guest may use the gym and pool but not the executive lounge.'\n\n" +
      "You hand the card to the hotel (Bearer token in Authorization header). The hotel doesn't need to call the agency every time — it just checks the card's hologram (validates JWT signature against the agency's public key) and reads the access level from the card (scopes in the JWT claims).\n\n" +
      "Key concepts:\n" +
      "  • Authorization Server = travel agency (issues tokens)\n" +
      "  • Resource Server = hotel (validates and honors tokens)\n" +
      "  • Scopes = the printed permissions on the key card\n" +
      "  • JWKS URI = the public-key directory that lets the hotel verify the hologram"
  },

  conceptSteps: [
    {
      step: 1,
      title: "Resource Server Configuration — oauth2ResourceServer()",
      explanation:
        "Add spring-boot-starter-oauth2-resource-server to your POM. " +
        "Set spring.security.oauth2.resourceserver.jwt.issuer-uri to your Authorization Server's base URL. " +
        "Spring Boot auto-configures a JwtDecoder that fetches the public keys from the well-known JWKS URI and validates every token automatically.",
      code:
`<!-- pom.xml -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-oauth2-resource-server</artifactId>
</dependency>

<!-- application.properties -->
spring.security.oauth2.resourceserver.jwt.issuer-uri=https://accounts.google.com
# Spring Boot auto-fetches https://accounts.google.com/.well-known/openid-configuration
# and configures JwtDecoder with the JWKS URI found there.

# ── Alternatively, point directly at the JWKS URI ──
# spring.security.oauth2.resourceserver.jwt.jwk-set-uri=https://accounts.google.com/.well-known/jwks`
    },
    {
      step: 2,
      title: "@EnableWebSecurity with oauth2ResourceServer() DSL",
      explanation:
        "Configure the SecurityFilterChain to use JWT resource-server mode. " +
        "The oauth2ResourceServer() DSL registers BearerTokenAuthenticationFilter automatically. " +
        "You can customise the JwtDecoder bean (e.g. add custom claim validators) or use the auto-configured one.",
      code:
`@Configuration
@EnableWebSecurity
@EnableMethodSecurity   // enables @PreAuthorize on methods
public class ResourceServerConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(sm -> sm
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/public/**").permitAll()
                .anyRequest().authenticated()
            )
            // Enable JWT-based OAuth2 resource server
            .oauth2ResourceServer(oauth2 -> oauth2
                .jwt(jwt -> jwt
                    .jwtAuthenticationConverter(jwtAuthenticationConverter())
                )
            );

        return http.build();
    }

    // Convert JWT claims to Spring Security GrantedAuthority objects
    @Bean
    public JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter grantedAuthoritiesConverter =
            new JwtGrantedAuthoritiesConverter();
        // By default it reads the "scope" / "scp" claim and prefixes with "SCOPE_"
        grantedAuthoritiesConverter.setAuthoritiesClaimName("roles");
        grantedAuthoritiesConverter.setAuthorityPrefix("ROLE_");

        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(grantedAuthoritiesConverter);
        return converter;
    }
}`
    },
    {
      step: 3,
      title: "Custom JwtDecoder Bean",
      explanation:
        "When you need custom validation — e.g. checking the audience claim or adding custom validators — you declare a JwtDecoder bean explicitly. " +
        "NimbusJwtDecoder is the default implementation; wrap it with a DelegatingOAuth2TokenValidator for composite validation.",
      code:
`@Bean
public JwtDecoder jwtDecoder() {
    // Fetch public keys from the JWKS URI
    NimbusJwtDecoder decoder = NimbusJwtDecoder
        .withJwkSetUri("https://auth.example.com/.well-known/jwks.json")
        .build();

    // Add standard validators
    OAuth2TokenValidator<Jwt> withIssuer =
        JwtValidators.createDefaultWithIssuer("https://auth.example.com");

    // Add a custom audience validator
    OAuth2TokenValidator<Jwt> audienceValidator = token -> {
        List<String> audiences = token.getAudience();
        if (audiences != null && audiences.contains("my-api")) {
            return OAuth2TokenValidatorResult.success();
        }
        return OAuth2TokenValidatorResult.failure(
            new OAuth2Error("invalid_token", "Required audience 'my-api' not found", null));
    };

    // Compose validators
    OAuth2TokenValidator<Jwt> combined =
        new DelegatingOAuth2TokenValidator<>(withIssuer, audienceValidator);
    decoder.setJwtValidator(combined);

    return decoder;
}`
    },
    {
      step: 4,
      title: "@PreAuthorize with Scopes and Roles",
      explanation:
        "Once @EnableMethodSecurity is active, you can annotate controller methods (or service methods) with @PreAuthorize to enforce scope or role requirements without any additional filter configuration.",
      code:
`@RestController
@RequestMapping("/api/users")
public class UserController {

    // Requires the token to carry scope 'read:users' (authority = 'SCOPE_read:users')
    @GetMapping
    @PreAuthorize("hasAuthority('SCOPE_read:users')")
    public List<UserDto> listUsers() { /* ... */ return List.of(); }

    // Requires ROLE_ADMIN (mapped from custom 'roles' claim)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteUser(@PathVariable Long id) { /* ... */ }

    // Combine multiple checks
    @PostMapping
    @PreAuthorize("hasAuthority('SCOPE_write:users') and hasRole('MANAGER')")
    public UserDto createUser(@RequestBody UserDto dto) { /* ... */ return dto; }
}

// ── Sample JWT payload after successful OAuth2 login ──
// {
//   "sub": "alice@example.com",
//   "iss": "https://auth.example.com",
//   "aud": ["my-api"],
//   "scope": "read:users write:users",
//   "roles": ["ROLE_MANAGER"],
//   "exp": 1718000000
// }`
    }
  ],

  keyTakeaways: [
    "OAuth2 separates authentication (who you are) from authorization (what you can do) via access tokens issued by an Authorization Server.",
    "A Resource Server validates incoming JWT bearer tokens — it never handles user credentials directly.",
    "spring.security.oauth2.resourceserver.jwt.issuer-uri auto-configures JwtDecoder by fetching the JWKS URI from the well-known discovery document.",
    "Use .oauth2ResourceServer(oauth2 -> oauth2.jwt(...)) in SecurityFilterChain to activate JWT validation.",
    "JwtAuthenticationConverter maps JWT claims (scopes, roles) to Spring Security GrantedAuthority objects.",
    "@PreAuthorize('hasAuthority(\"SCOPE_read:users\")') enforces scope-level access on individual methods.",
    "Custom JwtDecoder beans allow audience validation, custom claim parsing, or multi-tenant token handling."
  ],

  practiceQuestions: [
    mcq(
      "oauth2-mcq-1",
      "When Spring Boot auto-configures an OAuth2 Resource Server from spring.security.oauth2.resourceserver.jwt.issuer-uri, which URI does it call to obtain the public signing keys?",
      [
        "The issuer URI directly (GET /token)",
        "The issuer URI appended with /.well-known/openid-configuration, then follows the jwks_uri field",
        "The issuer URI appended with /public-key",
        "The Authorization header of the incoming request"
      ],
      1,
      "Spring Security fetches the OpenID Connect Discovery document at <issuer>/.well-known/openid-configuration, then reads the jwks_uri field and fetches the public keys from there. This follows the OpenID Connect Discovery specification (RFC 8414)."
    ),
    coding(
      "oauth2-coding-1",
      "Configure a Spring Boot Resource Server that: (1) accepts JWT bearer tokens, (2) uses a JWKS URI of 'https://auth.example.com/.well-known/jwks.json', (3) requires SCOPE_read:data for GET /data and SCOPE_write:data for POST /data, (4) uses stateless sessions.",
      `@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class ResourceServerConfig {

    // TODO: declare a SecurityFilterChain bean that:
    // - disables CSRF
    // - sets STATELESS session management
    // - permits /public/** without auth
    // - requires authentication for all other requests
    // - enables oauth2ResourceServer JWT with a custom JwtDecoder

    // TODO: declare a JwtDecoder bean using NimbusJwtDecoder
    // that reads from https://auth.example.com/.well-known/jwks.json

}

@RestController
@RequestMapping("/data")
public class DataController {
    // TODO: add @PreAuthorize for GET and POST
    @GetMapping public String getData() { return "data"; }
    @PostMapping public String postData() { return "saved"; }
}`,
      `@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class ResourceServerConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(sm -> sm
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/public/**").permitAll()
                .anyRequest().authenticated()
            )
            .oauth2ResourceServer(oauth2 -> oauth2
                .jwt(jwt -> jwt.decoder(jwtDecoder()))
            );
        return http.build();
    }

    @Bean
    public JwtDecoder jwtDecoder() {
        return NimbusJwtDecoder
            .withJwkSetUri("https://auth.example.com/.well-known/jwks.json")
            .build();
    }
}

@RestController
@RequestMapping("/data")
public class DataController {

    @GetMapping
    @PreAuthorize("hasAuthority('SCOPE_read:data')")
    public String getData() { return "data"; }

    @PostMapping
    @PreAuthorize("hasAuthority('SCOPE_write:data')")
    public String postData() { return "saved"; }
}`
    )
  ]
};

// 3. RBAC — Role-Based Access Control
const TOPIC_RBAC = {
  id: "rbac",
  title: "Role-Based Access Control",
  courseId: "spring-boot-advanced",
  section: "sba-security",
  prev: "oauth2",
  next: "security-filters",

  introduction:
    "Role-Based Access Control (RBAC) is the practice of granting permissions to users based on their assigned roles rather than individual identities. " +
    "A user is assigned one or more roles (ADMIN, MANAGER, USER), and each role carries a set of permissions (authorities). " +
    "Spring Security models roles as GrantedAuthority objects stored in the Authentication's authorities list. " +
    "By convention, role names are prefixed with ROLE_ internally; hasRole('ADMIN') checks for ROLE_ADMIN while hasAuthority('ROLE_ADMIN') checks the literal string. " +
    "@EnableMethodSecurity (replacing the deprecated @EnableGlobalMethodSecurity) activates method-level security annotations: @PreAuthorize, @PostAuthorize, @Secured, and @RolesAllowed. " +
    "Role hierarchies let ADMIN automatically inherit USER permissions without explicit assignment. " +
    "Spring Security also supports fine-grained permission checking with SpEL expressions inside @PreAuthorize.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Corporate Access Badges",
    body:
      "Imagine a company building where each floor has badge-controlled doors.\n\n" +
      "Every employee carries a badge (Authentication object) that lists their department/role: 'ADMIN', 'MANAGER', or 'INTERN'.\n\n" +
      "The door controllers (Spring Security method interceptors) check the badge roles before letting anyone through:\n" +
      "  • Server room (DELETE /admin/**) — ADMIN badge only\n" +
      "  • Meeting rooms (POST /reports) — MANAGER or above\n" +
      "  • Common area (GET /public) — anyone\n\n" +
      "A Role Hierarchy is like 'ADMIN automatically gets a Manager badge too' — they don't need two physical badges, the system treats ADMIN as including MANAGER permissions.\n\n" +
      "Fine-grained permissions (authorities) are like extra stickers on the badge: 'can_approve_budget', 'can_hire', 'can_read_logs' — more specific than just the role label."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@EnableMethodSecurity and @PreAuthorize",
      explanation:
        "@EnableMethodSecurity on a @Configuration class activates Spring Security's method interception infrastructure. " +
        "@PreAuthorize evaluates a Spring Expression Language (SpEL) expression before the method executes. " +
        "hasRole() strips the ROLE_ prefix automatically; hasAuthority() checks the exact string.",
      code:
`@Configuration
@EnableWebSecurity
@EnableMethodSecurity(
    prePostEnabled = true,   // enables @PreAuthorize / @PostAuthorize (default true)
    securedEnabled = true,   // enables @Secured
    jsr250Enabled = true     // enables @RolesAllowed
)
public class SecurityConfig { /* ... bean definitions ... */ }

// ─── Method-level security in a service ───
@Service
public class UserService {

    // Only ADMIN role may call this
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteUser(Long id) { /* ... */ }

    // ADMIN or MANAGER
    @PreAuthorize("hasRole('ADMIN') or hasRole('MANAGER')")
    public List<UserDto> listAllUsers() { /* ... */ return List.of(); }

    // Check the authenticated user's own data (SpEL with method argument)
    @PreAuthorize("hasRole('ADMIN') or #userId == authentication.principal.id")
    public UserDto getUser(Long userId) { /* ... */ return null; }

    // PostAuthorize — verify return value after method runs
    @PostAuthorize("returnObject.owner == authentication.name")
    public Document getDocument(Long docId) { /* ... */ return null; }
}`
    },
    {
      step: 2,
      title: "@Secured and hasAuthority vs hasRole",
      explanation:
        "@Secured is a simpler annotation from the Spring Security framework that only supports role name strings (no SpEL). " +
        "hasRole('ADMIN') is equivalent to hasAuthority('ROLE_ADMIN') — Spring Security automatically prepends ROLE_ when using hasRole(). " +
        "hasAuthority() is used for fine-grained permissions that are not roles (e.g. 'READ_PRIVILEGE', 'WRITE_PRIVILEGE').",
      code:
`// @Secured — simpler but no SpEL; accepts role strings with ROLE_ prefix
@Secured("ROLE_ADMIN")
public void adminOnlyAction() { /* ... */ }

@Secured({"ROLE_ADMIN", "ROLE_MANAGER"}) // any of these roles
public void managerAction() { /* ... */ }

// ── hasRole vs hasAuthority ──
// Both check GrantedAuthority objects in the Authentication

// hasRole('ADMIN')       checks for authority = "ROLE_ADMIN"  (prepends ROLE_ automatically)
// hasAuthority('ADMIN')  checks for authority = "ADMIN"       (exact match — no prefix)

@PreAuthorize("hasRole('ADMIN')")          // looks for "ROLE_ADMIN" in authorities
public void roleCheck() {}

@PreAuthorize("hasAuthority('ROLE_ADMIN')") // identical result — explicit prefix
public void authorityCheck() {}

@PreAuthorize("hasAuthority('CAN_APPROVE_LEAVE')") // fine-grained permission (not a role)
public void approveLeave() {}

// @RolesAllowed (JSR-250) — requires jsr250Enabled = true
@RolesAllowed("ADMIN")      // automatically treated as ROLE_ADMIN
public void jsr250Action() {}`
    },
    {
      step: 3,
      title: "Role Hierarchy",
      explanation:
        "Without a role hierarchy, a user with ADMIN role does not automatically pass a hasRole('USER') check. " +
        "RoleHierarchyImpl lets you define that ADMIN > MANAGER > USER, so an ADMIN passes any check that requires USER or MANAGER. " +
        "Wire it into Spring Security via a MethodSecurityExpressionHandler bean.",
      code:
`@Bean
public RoleHierarchy roleHierarchy() {
    RoleHierarchyImpl hierarchy = new RoleHierarchyImpl();
    // ROLE_ADMIN includes all ROLE_MANAGER permissions,
    // ROLE_MANAGER includes all ROLE_USER permissions
    hierarchy.setHierarchy(
        "ROLE_ADMIN > ROLE_MANAGER > ROLE_USER"
    );
    return hierarchy;
}

// Wire the hierarchy into SpEL-based method security
@Bean
public MethodSecurityExpressionHandler methodSecurityExpressionHandler(
        RoleHierarchy roleHierarchy) {
    DefaultMethodSecurityExpressionHandler handler =
        new DefaultMethodSecurityExpressionHandler();
    handler.setRoleHierarchy(roleHierarchy);
    return handler;
}

// Now an ADMIN user passes ALL of these:
// @PreAuthorize("hasRole('ADMIN')")
// @PreAuthorize("hasRole('MANAGER')")
// @PreAuthorize("hasRole('USER')")`
    },
    {
      step: 4,
      title: "HTTP-Level RBAC in SecurityFilterChain",
      explanation:
        "Beyond method-level security, you can enforce roles at the URL level in SecurityFilterChain using hasRole() or hasAuthority() inside requestMatchers(). " +
        "URL-level rules are evaluated before the request reaches a controller; method-level rules add a second layer of defence.",
      code:
`@Bean
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
        .authorizeHttpRequests(auth -> auth
            // Public endpoints
            .requestMatchers("/", "/public/**", "/auth/**").permitAll()

            // Admin-only area
            .requestMatchers("/admin/**").hasRole("ADMIN")

            // Reports accessible by ADMIN or MANAGER
            .requestMatchers("/reports/**").hasAnyRole("ADMIN", "MANAGER")

            // Fine-grained authority (not a role)
            .requestMatchers(HttpMethod.DELETE, "/api/**").hasAuthority("CAN_DELETE")

            // Everything else just needs to be authenticated
            .anyRequest().authenticated()
        );

    return http.build();
}

// ── Granting roles via UserDetailsService ──
UserDetails admin = User.builder()
    .username("admin")
    .password(encoder.encode("pass"))
    .roles("ADMIN", "USER")        // stored as ROLE_ADMIN, ROLE_USER
    .authorities("CAN_DELETE")     // additional fine-grained authority
    .build();`
    }
  ],

  keyTakeaways: [
    "RBAC assigns permissions to roles, not individuals — users inherit permissions through role assignment.",
    "@EnableMethodSecurity activates @PreAuthorize, @PostAuthorize, @Secured, and @RolesAllowed.",
    "hasRole('ADMIN') automatically prepends ROLE_ and checks for ROLE_ADMIN; hasAuthority() checks the exact string.",
    "@PreAuthorize supports full SpEL including method arguments (#userId) and return values (returnObject).",
    "RoleHierarchyImpl lets higher roles inherit all permissions of lower roles (ADMIN > MANAGER > USER).",
    "Wire RoleHierarchy into DefaultMethodSecurityExpressionHandler so SpEL expressions respect the hierarchy.",
    "Use URL-level hasRole() in SecurityFilterChain for coarse-grained rules and method-level @PreAuthorize for fine-grained control."
  ],

  practiceQuestions: [
    mcq(
      "rbac-mcq-1",
      "You annotate a method with @PreAuthorize(\"hasRole('MANAGER')\"). A user has the authority string 'ROLE_MANAGER' in their granted authorities. Will the check pass?",
      [
        "No — hasRole() requires the authority to be exactly 'MANAGER' without the ROLE_ prefix",
        "Yes — hasRole('MANAGER') automatically looks for 'ROLE_MANAGER' in the authorities",
        "No — you must use hasAuthority('ROLE_MANAGER') instead",
        "Yes — but only if @EnableGlobalMethodSecurity is used, not @EnableMethodSecurity"
      ],
      1,
      "hasRole('MANAGER') is a convenience method that prepends 'ROLE_' to the argument before checking the GrantedAuthority list. So hasRole('MANAGER') is equivalent to hasAuthority('ROLE_MANAGER') and will pass for a user with ROLE_MANAGER authority."
    ),
    coding(
      "rbac-coding-1",
      "Implement a RoleHierarchy bean where SUPER_ADMIN inherits ADMIN permissions, ADMIN inherits MANAGER permissions, and MANAGER inherits USER permissions. Then write a method annotated to allow access only to MANAGER and above (which should also allow ADMIN and SUPER_ADMIN due to hierarchy).",
      `@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    // TODO: declare RoleHierarchy bean
    // hierarchy: SUPER_ADMIN > ADMIN > MANAGER > USER

    // TODO: declare MethodSecurityExpressionHandler bean
    //        and wire in the role hierarchy

}

@Service
public class ReportService {

    // TODO: annotate this method so only MANAGER and above can call it
    public List<String> generateReport() {
        return List.of("report-data");
    }
}`,
      `@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    @Bean
    public RoleHierarchy roleHierarchy() {
        RoleHierarchyImpl hierarchy = new RoleHierarchyImpl();
        hierarchy.setHierarchy(
            "ROLE_SUPER_ADMIN > ROLE_ADMIN > ROLE_MANAGER > ROLE_USER"
        );
        return hierarchy;
    }

    @Bean
    public MethodSecurityExpressionHandler methodSecurityExpressionHandler(
            RoleHierarchy roleHierarchy) {
        DefaultMethodSecurityExpressionHandler handler =
            new DefaultMethodSecurityExpressionHandler();
        handler.setRoleHierarchy(roleHierarchy);
        return handler;
    }
}

@Service
public class ReportService {

    @PreAuthorize("hasRole('MANAGER')")
    // MANAGER, ADMIN, and SUPER_ADMIN all pass due to hierarchy
    public List<String> generateReport() {
        return List.of("report-data");
    }
}`
    )
  ]
};

// 4. Spring Security Filters
const TOPIC_SECURITY_FILTERS = {
  id: "security-filters",
  title: "Spring Security Filters",
  courseId: "spring-boot-advanced",
  section: "sba-security",
  prev: "rbac",
  next: "lazy-eager-loading",

  introduction:
    "Spring Security is built entirely around a chain of Servlet filters that intercept every HTTP request before it reaches a controller. " +
    "The entry point is DelegatingFilterProxy, a standard Servlet filter registered by Spring Boot that delegates to FilterChainProxy. " +
    "FilterChainProxy selects the matching SecurityFilterChain and runs the request through a precise, ordered list of filters: channel enforcement, security context persistence, logout, authentication (form, basic, bearer token), session fixation, anonymous authentication, exception translation, and authorization. " +
    "Order matters — a filter can short-circuit the chain by writing to the response directly or by throwing an exception. " +
    "You extend OncePerRequestFilter to write your own filter (e.g. JWT validation, request logging, IP allow-listing) and register it at a specific position in the chain using addFilterBefore() or addFilterAfter(). " +
    "The @Order annotation controls ordering when multiple filter beans exist outside the security filter chain.",

  realWorldAnalogy: {
    title: "Real-World Analogy: Airport Security Checkpoints",
    body:
      "Think of every HTTP request as a passenger boarding a flight, passing through a series of security checkpoints at an airport.\n\n" +
      "Checkpoint 1 — Ticket check (SecurityContextPersistenceFilter): Do you already have a boarding pass (existing session)? If yes, proceed.\n" +
      "Checkpoint 2 — Document verification (UsernamePasswordAuthenticationFilter): Are you presenting credentials? Verify them and issue a boarding pass.\n" +
      "Checkpoint 3 — Customs (ExceptionTranslationFilter): If anything went wrong above, redirect to the appropriate error (401 Unauthorized / 403 Forbidden).\n" +
      "Checkpoint 4 — Gate check (AuthorizationFilter): Does your ticket (authorities) match the gate (endpoint) you are trying to board?\n\n" +
      "Your custom JWT filter is like adding a special biometric scanner at a specific checkpoint — you slot it in exactly where it needs to be in the queue. " +
      "If any checkpoint fails, the passenger (request) is turned away and never reaches the plane (controller)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "OncePerRequestFilter — Writing a Custom Filter",
      explanation:
        "OncePerRequestFilter is the recommended base class for custom filters. " +
        "It guarantees single execution per request dispatch and provides the typed doFilterInternal() method. " +
        "shouldNotFilter() lets you skip specific paths (e.g. public endpoints) without adding conditional logic inside doFilterInternal().",
      code:
`import jakarta.servlet.FilterChain;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class RequestLoggingFilter extends OncePerRequestFilter {

    private static final org.slf4j.Logger log =
        org.slf4j.LoggerFactory.getLogger(RequestLoggingFilter.class);

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws java.io.IOException, jakarta.servlet.ServletException {

        long start = System.currentTimeMillis();
        try {
            // Pre-processing: log incoming request
            log.info("Incoming: {} {}", request.getMethod(), request.getRequestURI());

            // Always call filterChain.doFilter() to continue the chain
            filterChain.doFilter(request, response);

        } finally {
            // Post-processing: log response time (runs even if an exception occurs)
            long elapsed = System.currentTimeMillis() - start;
            log.info("Completed: {} {} -> {} in {}ms",
                request.getMethod(), request.getRequestURI(),
                response.getStatus(), elapsed);
        }
    }

    // Skip logging for actuator endpoints
    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return request.getRequestURI().startsWith("/actuator");
    }
}`
    },
    {
      step: 2,
      title: "Filter Ordering — addFilterBefore / addFilterAfter / @Order",
      explanation:
        "Inside a SecurityFilterChain, use addFilterBefore() or addFilterAfter() to position your filter relative to a known Spring Security filter class. " +
        "For filters registered as Beans outside SecurityFilterChain, use @Order(Ordered.HIGHEST_PRECEDENCE) or @Order(int) to control execution sequence across multiple filter chains. " +
        "Be careful: a @Component filter with @Order is also auto-registered by Spring Boot as a standard Servlet filter — to avoid double registration for security-chain filters, do NOT annotate them with @Component; register them only inside SecurityConfig.",
      code:
`// ── Inside SecurityFilterChain ──
@Bean
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
        // Run JWT filter BEFORE Spring's UsernamePasswordAuthenticationFilter
        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)

        // Run an IP-allow-list filter BEFORE the JWT filter
        .addFilterBefore(ipAllowListFilter, JwtAuthenticationFilter.class)

        // Run an audit-logging filter AFTER the authorization filter
        .addFilterAfter(auditLogFilter, AuthorizationFilter.class);

    return http.build();
}

// ── @Order for standalone Servlet filters (not inside SecurityFilterChain) ──
@Component
@Order(1)  // lower number = higher priority = runs first
public class CorsFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest req,
                                    HttpServletResponse res,
                                    FilterChain chain)
            throws java.io.IOException, jakarta.servlet.ServletException {
        res.setHeader("Access-Control-Allow-Origin", "*");
        chain.doFilter(req, res);
    }
}

@Component
@Order(2)  // runs after CorsFilter
public class RateLimitFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest req,
                                    HttpServletResponse res,
                                    FilterChain chain)
            throws java.io.IOException, jakarta.servlet.ServletException {
        // rate-limiting logic...
        chain.doFilter(req, res);
    }
}`
    },
    {
      step: 3,
      title: "Custom Authentication Filter — Extending UsernamePasswordAuthenticationFilter",
      explanation:
        "To customise the login process (e.g. accept JSON bodies instead of form parameters, add MFA), extend UsernamePasswordAuthenticationFilter and override attemptAuthentication(). " +
        "Wire your custom filter into the SecurityFilterChain in place of the default form-login filter.",
      code:
`public class JsonLoginFilter extends UsernamePasswordAuthenticationFilter {

    private final ObjectMapper objectMapper;

    public JsonLoginFilter(AuthenticationManager authManager, ObjectMapper objectMapper) {
        super(authManager);
        this.objectMapper = objectMapper;
        setFilterProcessesUrl("/auth/login"); // intercept this URL
    }

    @Override
    public Authentication attemptAuthentication(HttpServletRequest request,
                                                HttpServletResponse response)
            throws AuthenticationException {
        try {
            // Parse JSON body instead of form parameters
            LoginRequest creds = objectMapper.readValue(
                request.getInputStream(), LoginRequest.class);

            UsernamePasswordAuthenticationToken authToken =
                new UsernamePasswordAuthenticationToken(
                    creds.getUsername(), creds.getPassword());

            return getAuthenticationManager().authenticate(authToken);

        } catch (java.io.IOException e) {
            throw new AuthenticationServiceException("Failed to parse credentials", e);
        }
    }

    // Called on successful authentication
    @Override
    protected void successfulAuthentication(HttpServletRequest request,
                                            HttpServletResponse response,
                                            FilterChain chain,
                                            Authentication authResult)
            throws java.io.IOException, jakarta.servlet.ServletException {
        // Customise: write JWT in response body instead of redirecting
        response.setContentType("application/json");
        response.getWriter().write(
            "{\"message\": \"Login successful\", \"user\": \""
            + authResult.getName() + "\"}");
    }
}

// Register in SecurityConfig:
@Bean
public SecurityFilterChain filterChain(HttpSecurity http,
                                        AuthenticationManager authManager,
                                        ObjectMapper objectMapper) throws Exception {
    JsonLoginFilter jsonLoginFilter = new JsonLoginFilter(authManager, objectMapper);

    http
        .csrf(csrf -> csrf.disable())
        .addFilter(jsonLoginFilter)  // replaces default UsernamePasswordAuthenticationFilter
        .formLogin(form -> form.disable()); // disable default form login

    return http.build();
}`
    },
    {
      step: 4,
      title: "Spring Security Filter Chain Order — Key Built-in Filters",
      explanation:
        "Spring Security's built-in filters execute in a defined order. Knowing this order is essential when inserting custom filters at the correct position. " +
        "The most important positions for custom filters are: before UsernamePasswordAuthenticationFilter (for JWT/token validation) and after SecurityContextHolderFilter (for filters that need the security context populated).",
      code:
`// Spring Security's default filter chain order (simplified):
//
//  1. DisableEncodeUrlFilter
//  2. SecurityContextHolderFilter          ← restores SecurityContext from storage
//  3. HeaderWriterFilter                   ← adds security headers (X-Frame-Options etc.)
//  4. CsrfFilter                           ← validates CSRF token
//  5. LogoutFilter                         ← handles /logout
//  6. UsernamePasswordAuthenticationFilter ← processes form login
//  7. DefaultLoginPageGeneratingFilter
//  8. DefaultLogoutPageGeneratingFilter
//  9. BasicAuthenticationFilter            ← processes HTTP Basic Auth
// 10. RequestCacheAwareFilter
// 11. SecurityContextHolderAwareRequestFilter
// 12. AnonymousAuthenticationFilter        ← sets anonymous auth if no auth yet
// 13. ExceptionTranslationFilter           ← converts AuthExceptions to HTTP responses
// 14. AuthorizationFilter                  ← enforces access rules (the actual "gate")

// ── Where to insert custom filters ──
http
    // JWT filter: before UsernamePasswordAuthenticationFilter (position 6)
    .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)

    // Request-validation filter: after SecurityContextHolderFilter (position 2)
    .addFilterAfter(requestValidator, SecurityContextHolderFilter.class)

    // Audit filter: at the same position as ExceptionTranslationFilter (position 13)
    .addFilterAt(auditFilter, ExceptionTranslationFilter.class);

// Print the actual filter order at startup (useful for debugging):
// logging.level.org.springframework.security.web.FilterChainProxy=DEBUG`
    }
  ],

  keyTakeaways: [
    "Spring Security is a chain of Servlet filters — each request passes through all filters in order before reaching a controller.",
    "DelegatingFilterProxy → FilterChainProxy → SecurityFilterChain is the delegation path for every HTTP request.",
    "OncePerRequestFilter is the correct base class for custom filters; it guarantees single execution and provides typed doFilterInternal().",
    "Use shouldNotFilter() to skip filter logic for specific paths instead of if-statements inside doFilterInternal().",
    "addFilterBefore(myFilter, UsernamePasswordAuthenticationFilter.class) is the canonical position for JWT validation filters.",
    "Filters annotated with @Component are auto-registered as Servlet filters by Spring Boot — avoid double-registering them inside SecurityFilterChain.",
    "Enable DEBUG logging on FilterChainProxy to print the exact filter order and diagnose security configuration issues."
  ],

  practiceQuestions: [
    mcq(
      "security-filters-mcq-1",
      "You write a custom filter that extends OncePerRequestFilter and annotate it with @Component. You also register it with http.addFilterBefore() in SecurityConfig. What will happen?",
      [
        "The filter will run twice — once as a Servlet filter (from @Component) and once inside the SecurityFilterChain",
        "The filter will run only once because Spring deduplicates @Component filters",
        "A BeanDefinitionException will be thrown at startup",
        "The filter will run only inside the SecurityFilterChain; @Component is ignored"
      ],
      0,
      "When a filter is both a @Component (auto-registered by Spring Boot as a Servlet filter) and explicitly added to the SecurityFilterChain via addFilterBefore(), it is registered twice and will execute twice per request. To avoid this, either remove @Component and only register it via addFilterBefore(), or keep @Component but do not add it manually to SecurityFilterChain."
    ),
    coding(
      "security-filters-coding-1",
      "Implement a custom OncePerRequestFilter called ApiKeyFilter that: (1) reads an 'X-API-Key' header from the request, (2) checks if it equals a valid key ('secret-api-key-123'), (3) if valid, sets an AnonymousAuthenticationToken in the SecurityContext, (4) if invalid, returns 401 Unauthorized with message 'Invalid API Key', (5) skips the check for /public/** paths.",
      `import jakarta.servlet.FilterChain;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.filter.OncePerRequestFilter;

public class ApiKeyFilter extends OncePerRequestFilter {

    private static final String VALID_API_KEY = "secret-api-key-123";

    // TODO: implement doFilterInternal
    // - read X-API-Key header
    // - if missing or invalid, respond with 401 and message "Invalid API Key"
    // - if valid, set AnonymousAuthenticationToken in SecurityContextHolder
    //   and call filterChain.doFilter()

    // TODO: implement shouldNotFilter
    // - return true for requests to /public/**
}`,
      `import jakarta.servlet.FilterChain;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;
import java.util.List;

public class ApiKeyFilter extends OncePerRequestFilter {

    private static final String VALID_API_KEY = "secret-api-key-123";

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws java.io.IOException, jakarta.servlet.ServletException {

        String apiKey = request.getHeader("X-API-Key");

        if (apiKey == null || !apiKey.equals(VALID_API_KEY)) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\": \"Invalid API Key\"}");
            return; // stop the chain — do NOT call filterChain.doFilter()
        }

        // Valid key — set a simple authenticated token
        AnonymousAuthenticationToken auth = new AnonymousAuthenticationToken(
            "api-key", "apiKeyUser",
            List.of(new SimpleGrantedAuthority("ROLE_API_USER")));
        SecurityContextHolder.getContext().setAuthentication(auth);

        filterChain.doFilter(request, response);
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return request.getRequestURI().startsWith("/public/");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Registry Export
// ─────────────────────────────────────────────

export const SB_ADV_PART1B = {
  "spring-boot-advanced::sba-security::jwt-authentication": TOPIC_JWT_AUTH,
  "spring-boot-advanced::sba-security::oauth2": TOPIC_OAUTH2,
  "spring-boot-advanced::sba-security::rbac": TOPIC_RBAC,
  "spring-boot-advanced::sba-security::security-filters": TOPIC_SECURITY_FILTERS,
};
