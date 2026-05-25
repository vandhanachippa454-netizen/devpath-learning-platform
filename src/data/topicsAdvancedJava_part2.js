// topicsAdvancedJava_part2.js — Advanced Java: Servlets
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 1. servlet-intro
// ─────────────────────────────────────────────
const TOPIC_SERVLET_INTRO = {
  id: "servlet-intro",
  title: "Introduction to Servlets",
  courseId: "java-advanced",
  section: "servlets",
  prev: "rowset",
  next: "servlet-lifecycle",
  introduction:
    "A Servlet is a Java class that runs inside a web/application server (container) such as Apache Tomcat. " +
    "It receives HTTP requests from browsers, processes them (often interacting with a database), and sends back HTTP responses. " +
    "Servlets replaced CGI (Common Gateway Interface) scripts because they are much faster, portable, and object-oriented. " +
    "Modern servlets use the Jakarta EE API (formerly javax.servlet, now jakarta.servlet after the javax→jakarta namespace migration).",
  realWorldAnalogy: {
    title: "Restaurant Kitchen",
    body:
      "Think of a web server as a restaurant. The browser is the customer who places an order (HTTP request). " +
      "The waiter (Tomcat) takes the order to the kitchen. The chef (Servlet) prepares the dish (business logic + DB access) " +
      "and the waiter delivers the plate back to the customer (HTTP response). " +
      "CGI would mean hiring a brand-new chef for every single order — extremely wasteful. " +
      "Servlets keep one chef who handles multiple orders using separate threads.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "What is a Servlet?",
      explanation:
        "A Servlet is a Java class managed by a servlet container (e.g., Tomcat). " +
        "It typically extends HttpServlet, overrides doGet() or doPost(), and uses HttpServletRequest / HttpServletResponse objects. " +
        "The container handles the network layer so the developer focuses purely on business logic.",
      code:
`import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/hello")          // maps URL /hello to this servlet
public class HelloServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        res.setContentType("text/html;charset=UTF-8");
        PrintWriter out = res.getWriter();
        out.println("<h1>Hello from Servlet!</h1>");
    }
}`,
    },
    {
      step: 2,
      title: "Servlet vs CGI",
      explanation:
        "CGI (Common Gateway Interface) creates a new OS process for every HTTP request — expensive and slow. " +
        "A Servlet container creates only one instance of each servlet and handles concurrent requests using lightweight threads. " +
        "This makes servlets orders of magnitude faster under load. Additionally, servlets are Java — type-safe, portable, and reusable.",
      code:
`/*  CGI model (conceptual — NOT Java):
 *    Request 1 → fork process → execute script → exit
 *    Request 2 → fork process → execute script → exit
 *    (each fork ~10-50 ms overhead, limited by OS process table)
 *
 *  Servlet model:
 *    Startup  → load HelloServlet (once)
 *    Request 1 → Thread-1 → HelloServlet.service()
 *    Request 2 → Thread-2 → HelloServlet.service()
 *    (thread creation ~µs, shared JVM heap)
 */`,
    },
    {
      step: 3,
      title: "Deployment: web.xml vs @WebServlet",
      explanation:
        "Before Servlet 3.0 (Servlet 3.0 = Java EE 6), every servlet had to be declared in WEB-INF/web.xml. " +
        "Since Servlet 3.0, the @WebServlet annotation lets you declare URL mappings directly on the class, " +
        "removing the need for web.xml entries. Both mechanisms can coexist. " +
        "Note the package change: pre-Jakarta EE 9 used javax.servlet; Jakarta EE 9+ uses jakarta.servlet.",
      code:
`<!-- web.xml style (classic) -->
<servlet>
    <servlet-name>HelloServlet</servlet-name>
    <servlet-class>com.example.HelloServlet</servlet-class>
</servlet>
<servlet-mapping>
    <servlet-name>HelloServlet</servlet-name>
    <url-pattern>/hello</url-pattern>
</servlet-mapping>

<!-- ─── vs ─── -->

// Annotation style (Servlet 3.0+)
@WebServlet(
    name        = "HelloServlet",
    urlPatterns = { "/hello", "/hi" }
)
public class HelloServlet extends HttpServlet { ... }`,
    },
  ],
  keyTakeaways: [
    "A Servlet is a Java class running inside a container (e.g., Tomcat) that handles HTTP requests and responses.",
    "Servlets use threads (not processes), making them far more efficient than CGI scripts.",
    "Use @WebServlet annotation (Servlet 3.0+) for zero-XML mapping; fall back to web.xml for fine-grained control.",
    "Jakarta EE 9+ renamed the package from javax.servlet to jakarta.servlet — update imports when migrating.",
    "Typical architecture: Browser ↔ Tomcat ↔ Servlet ↔ Database.",
  ],
  practiceQuestions: [
    mcq(
      "servlet-intro-mcq1",
      "Which of the following best explains why Servlets are faster than CGI scripts for handling concurrent requests?",
      [
        "Servlets compile to native machine code.",
        "Servlets use threads within a single JVM process instead of forking a new OS process per request.",
        "Servlets bypass the HTTP protocol for internal requests.",
        "Servlets cache every response in memory automatically.",
      ],
      "Servlets use threads within a single JVM process instead of forking a new OS process per request.",
      "CGI spawns a new OS process for every request, which is expensive. Servlets run inside a single JVM and create lightweight threads per request, drastically reducing overhead."
    ),
    mcq(
      "servlet-intro-mcq2",
      "After the Jakarta EE 9 namespace migration, which import should you use for HttpServlet?",
      [
        "javax.servlet.http.HttpServlet",
        "java.servlet.http.HttpServlet",
        "jakarta.servlet.http.HttpServlet",
        "org.apache.servlet.http.HttpServlet",
      ],
      "jakarta.servlet.http.HttpServlet",
      "Jakarta EE 9 renamed all javax.* packages to jakarta.*. The correct import is jakarta.servlet.http.HttpServlet when targeting Tomcat 10+ or any Jakarta EE 9+ server."
    ),
    coding(
      "servlet-intro-coding1",
      "Write a servlet mapped to '/greet' that reads a query parameter 'name' from the GET request and responds with an HTML page saying 'Hello, <name>!'. If 'name' is missing, default to 'World'.",
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/greet")
public class GreetServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        // TODO: read "name" param, default to "World"
        // TODO: write HTML response
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/greet")
public class GreetServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        String name = req.getParameter("name");
        if (name == null || name.isBlank()) {
            name = "World";
        }
        res.setContentType("text/html;charset=UTF-8");
        PrintWriter out = res.getWriter();
        out.println("<!DOCTYPE html><html><body>");
        out.println("<h1>Hello, " + name + "!</h1>");
        out.println("</body></html>");
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 2. servlet-lifecycle
// ─────────────────────────────────────────────
const TOPIC_SERVLET_LIFECYCLE = {
  id: "servlet-lifecycle",
  title: "Servlet Lifecycle",
  courseId: "java-advanced",
  section: "servlets",
  prev: "servlet-intro",
  next: "generic-servlet",
  introduction:
    "Every servlet goes through a well-defined lifecycle managed entirely by the servlet container. " +
    "Understanding this lifecycle — init(), service(), and destroy() — is fundamental to writing correct, " +
    "thread-safe servlets. Because the container creates only one servlet instance and serves many concurrent " +
    "requests through separate threads, instance variables are a common source of bugs.",
  realWorldAnalogy: {
    title: "Vending Machine",
    body:
      "A vending machine is set up once (init), serves many customers repeatedly without being rebuilt (service called per request), " +
      "and is decommissioned at the end of its life (destroy). " +
      "If two customers press buttons simultaneously, the machine handles both at once — just like a servlet handling two threads. " +
      "Storing 'current customer's coin count' in an instance variable would mix up the two customers — that's the thread-safety trap.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "init() — Born Once",
      explanation:
        "The container calls init() exactly once, either on the first request or at startup (if load-on-startup is set). " +
        "Use it for one-time setup: opening DB connections, reading config, loading caches. " +
        "GenericServlet provides two versions: init(ServletConfig) (called by the container) and the no-arg init() " +
        "(a convenience hook you override instead; it is called by the container's init(ServletConfig) after storing the config).",
      code:
`@WebServlet(urlPatterns = "/data", loadOnStartup = 1)
public class DataServlet extends HttpServlet {

    private DataSource ds;   // OK: initialised once in init()

    @Override
    public void init() throws ServletException {
        // Called once — safe to do expensive setup here
        ds = (DataSource) getServletContext()
                .getAttribute("dataSource");
        log("DataServlet initialised");
    }
}`,
    },
    {
      step: 2,
      title: "service() — Called Per Request",
      explanation:
        "For every incoming HTTP request the container calls service(). " +
        "HttpServlet's default service() reads the HTTP method and delegates to doGet(), doPost(), doPut(), doDelete(), etc. " +
        "You normally override the doXxx() methods, not service() itself. " +
        "THREAD SAFETY: Each concurrent request runs service() on the same servlet instance in a different thread. " +
        "Never store request-specific data in instance variables — use local variables or request attributes.",
      code:
`public class CounterServlet extends HttpServlet {

    // DANGER — shared across all threads
    private int counter = 0;

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        counter++;                       // race condition!
        res.getWriter().println(counter);
    }
}

// CORRECT — use AtomicInteger for shared mutable state
public class SafeCounterServlet extends HttpServlet {

    private final AtomicInteger counter = new AtomicInteger(0);

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        int val = counter.incrementAndGet();  // thread-safe
        res.getWriter().println(val);
    }
}`,
    },
    {
      step: 3,
      title: "destroy() — Shut Down Gracefully",
      explanation:
        "The container calls destroy() once before unloading the servlet (server shutdown or app redeployment). " +
        "Use it to release resources acquired in init(): close DB connections, flush logs, cancel scheduled tasks. " +
        "After destroy() returns, the container removes the instance. " +
        "Note: SingleThreadModel (deprecated since Servlet 2.4) forced single-threaded access by pooling instances — avoid it.",
      code:
`@Override
public void destroy() {
    // Release resources — called once on shutdown
    if (ds instanceof Closeable) {
        try {
            ((Closeable) ds).close();
        } catch (IOException e) {
            log("Error closing DataSource", e);
        }
    }
    log("DataServlet destroyed");
}

/*  Lifecycle summary:
 *  1. Container loads class & calls constructor (once)
 *  2. Container calls init()               (once)
 *  3. Container calls service() per request (many times, multi-threaded)
 *  4. Container calls destroy()            (once, on shutdown)
 */`,
    },
  ],
  keyTakeaways: [
    "The servlet lifecycle has three phases: init() (once), service() (per request), destroy() (once).",
    "service() in HttpServlet dispatches to doGet(), doPost(), doPut(), doDelete(), etc. based on the HTTP method.",
    "Only one servlet instance exists; concurrent requests run on separate threads — instance variables are shared.",
    "Prefer local variables for request-scoped data; use AtomicXxx or synchronize for legitimate shared state.",
    "SingleThreadModel is deprecated; never use it in new code.",
    "init(ServletConfig) calls the no-arg init() — override the no-arg version to avoid accidentally dropping the config.",
  ],
  practiceQuestions: [
    mcq(
      "servlet-lifecycle-mcq1",
      "How many times does the container call init() for a single servlet instance during its lifetime?",
      [
        "Once per request.",
        "Once per session.",
        "Exactly once.",
        "Twice — once for GET and once for POST.",
      ],
      "Exactly once.",
      "init() is called exactly once by the container after the servlet instance is created, either at first request or at startup (load-on-startup). It is never called again for that instance."
    ),
    mcq(
      "servlet-lifecycle-mcq2",
      "Why is storing request-specific data in a servlet instance variable dangerous?",
      [
        "Instance variables are garbage-collected between requests.",
        "The container serialises instance variables to disk on each request.",
        "Multiple threads execute service() on the same servlet instance concurrently, so instance variables are shared and can be overwritten.",
        "The Servlet API prohibits non-static instance variables.",
      ],
      "Multiple threads execute service() on the same servlet instance concurrently, so instance variables are shared and can be overwritten.",
      "There is only one servlet instance. Concurrent requests run service() simultaneously on different threads. If both threads write to the same instance variable, they corrupt each other's data — a classic race condition."
    ),
    coding(
      "servlet-lifecycle-coding1",
      "Implement a servlet that counts the total number of requests it has received since startup (thread-safely) and prints that count in the response. Also log 'Servlet started' in init() and 'Servlet stopped' in destroy().",
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;
import java.util.concurrent.atomic.AtomicLong;

@WebServlet("/count")
public class RequestCountServlet extends HttpServlet {

    // TODO: declare a thread-safe counter

    @Override
    public void init() {
        // TODO: log startup message
    }

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        // TODO: increment counter and print it
    }

    @Override
    public void destroy() {
        // TODO: log shutdown message
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;
import java.util.concurrent.atomic.AtomicLong;

@WebServlet("/count")
public class RequestCountServlet extends HttpServlet {

    private final AtomicLong requestCount = new AtomicLong(0);

    @Override
    public void init() {
        log("Servlet started");
    }

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        long count = requestCount.incrementAndGet();
        res.setContentType("text/plain;charset=UTF-8");
        res.getWriter().println("Total requests: " + count);
    }

    @Override
    public void destroy() {
        log("Servlet stopped");
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 3. generic-servlet
// ─────────────────────────────────────────────
const TOPIC_GENERIC_SERVLET = {
  id: "generic-servlet",
  title: "GenericServlet",
  courseId: "java-advanced",
  section: "servlets",
  prev: "servlet-lifecycle",
  next: "http-servlet",
  introduction:
    "GenericServlet is an abstract class in jakarta.servlet that provides a protocol-independent base implementation " +
    "of the Servlet interface. It also implements ServletConfig and Serializable, acting as a convenience class " +
    "so you only have to implement the single abstract service() method. " +
    "In practice, most web developers extend HttpServlet (which extends GenericServlet) rather than GenericServlet " +
    "directly, but understanding GenericServlet clarifies the Servlet hierarchy and the origin of helper methods " +
    "like getInitParameter(), getServletContext(), and log().",
  realWorldAnalogy: {
    title: "Abstract Base Employee",
    body:
      "GenericServlet is like a base employee contract that handles all the administrative paperwork (config, logging, context) " +
      "and says 'you must know how to do your core job' (service()). " +
      "HttpServlet is a specialised employee who further refines 'core job' into specific tasks: handle a phone call (doGet), " +
      "handle an email (doPost), etc. You hire the specialist (HttpServlet) for web work, " +
      "but the base contract (GenericServlet) is always there underneath.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Class Hierarchy and Interfaces",
      explanation:
        "GenericServlet implements three interfaces: Servlet (lifecycle + service), ServletConfig (init params + context), " +
        "and Serializable. By implementing ServletConfig directly, GenericServlet lets you call getInitParameter() " +
        "and getServletContext() without first obtaining the config object. " +
        "The only abstract method is service(ServletRequest, ServletResponse) — subclasses must implement it.",
      code:
`// Simplified view of the hierarchy
interface Servlet {
    void init(ServletConfig config) throws ServletException;
    void service(ServletRequest req, ServletResponse res) throws ...;
    void destroy();
    ServletConfig getServletConfig();
    String getServletInfo();
}

interface ServletConfig {
    String getInitParameter(String name);
    Enumeration<String> getInitParameterNames();
    ServletContext getServletContext();
    String getServletName();
}

// GenericServlet implements both + Serializable
public abstract class GenericServlet
        implements Servlet, ServletConfig, Serializable {

    public abstract void service(ServletRequest req,
                                 ServletResponse res)
            throws ServletException, IOException;

    // All other methods have default implementations
}`,
    },
    {
      step: 2,
      title: "Key Helper Methods from GenericServlet",
      explanation:
        "GenericServlet stores the ServletConfig passed to init(ServletConfig) and exposes it through convenience methods. " +
        "getInitParameter(name) reads init params declared in @WebServlet(initParams) or web.xml. " +
        "getServletContext() returns the shared application-level context. " +
        "log(msg) and log(msg, throwable) write to the container's log file. " +
        "Override the no-arg init() (not init(ServletConfig)) to avoid accidentally discarding the stored config.",
      code:
`@WebServlet(
    urlPatterns = "/report",
    initParams  = {
        @WebInitParam(name = "format", value = "PDF"),
        @WebInitParam(name = "maxRows", value = "1000")
    }
)
public class ReportServlet extends GenericServlet {

    private String format;
    private int maxRows;

    @Override
    public void init() throws ServletException {
        // getInitParameter() comes from GenericServlet/ServletConfig
        format  = getInitParameter("format");
        maxRows = Integer.parseInt(getInitParameter("maxRows"));
        log("ReportServlet ready — format=" + format);
    }

    @Override
    public void service(ServletRequest req, ServletResponse res)
            throws ServletException, IOException {
        res.setContentType("text/plain");
        res.getWriter().println("Format: " + format +
                                ", maxRows: " + maxRows);
    }
}`,
    },
    {
      step: 3,
      title: "GenericServlet vs HttpServlet",
      explanation:
        "GenericServlet is protocol-agnostic — it can theoretically handle FTP, SMTP, or any other protocol " +
        "as long as the container supports it. HttpServlet specialises GenericServlet for HTTP: " +
        "it overrides service(ServletRequest, ServletResponse) to cast to Http* types and then dispatches " +
        "to doGet/doPost/doPut/doDelete/doHead/doOptions/doTrace based on the HTTP method. " +
        "For any HTTP-based web application, always extend HttpServlet.",
      code:
`// GenericServlet — protocol-agnostic
public class EchoServlet extends GenericServlet {
    public void service(ServletRequest req, ServletResponse res)
            throws IOException {
        // Works with any protocol the container supports
        res.getWriter().println("Echo: " + req.getParameter("msg"));
    }
}

// HttpServlet — HTTP-specific, recommended for web apps
public class EchoHttpServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        // HTTP-aware: can read headers, set status codes, etc.
        res.setStatus(HttpServletResponse.SC_OK);
        res.getWriter().println("Echo: " + req.getParameter("msg"));
    }
}`,
    },
  ],
  keyTakeaways: [
    "GenericServlet is an abstract class implementing Servlet, ServletConfig, and Serializable.",
    "Its only abstract method is service(ServletRequest, ServletResponse) — subclasses must implement it.",
    "It provides convenience methods: getInitParameter(), getServletContext(), log(), getServletName().",
    "Override the no-arg init() hook rather than init(ServletConfig) to keep the stored config intact.",
    "HttpServlet extends GenericServlet and adds HTTP-specific dispatch (doGet, doPost, etc.).",
    "Use GenericServlet only for non-HTTP protocols; use HttpServlet for all standard web applications.",
  ],
  practiceQuestions: [
    mcq(
      "generic-servlet-mcq1",
      "Which method is the only abstract method in GenericServlet that subclasses must implement?",
      [
        "init()",
        "doGet()",
        "service(ServletRequest, ServletResponse)",
        "doService()",
      ],
      "service(ServletRequest, ServletResponse)",
      "GenericServlet declares service(ServletRequest, ServletResponse) as abstract. All other lifecycle methods (init, destroy) have default implementations. HttpServlet provides a concrete service() and instead makes doGet/doPost protected."
    ),
    mcq(
      "generic-servlet-mcq2",
      "Why should you override the no-arg init() instead of init(ServletConfig) in GenericServlet?",
      [
        "The no-arg init() is faster at runtime.",
        "init(ServletConfig) is final and cannot be overridden.",
        "Overriding init(ServletConfig) without calling super.init(config) discards the stored ServletConfig, breaking getInitParameter() and getServletContext().",
        "The no-arg init() is called before the constructor.",
      ],
      "Overriding init(ServletConfig) without calling super.init(config) discards the stored ServletConfig, breaking getInitParameter() and getServletContext().",
      "GenericServlet.init(ServletConfig) stores the config and then calls no-arg init(). If you override init(ServletConfig) and forget super.init(config), the config is lost. Overriding no-arg init() is safe because the config is already stored."
    ),
    coding(
      "generic-servlet-coding1",
      "Extend GenericServlet (not HttpServlet) to create a servlet mapped to '/ping' that reads an init parameter 'appName' and responds with 'pong from <appName>'. Register the init param using @WebServlet.",
      `import jakarta.servlet.*;
import jakarta.servlet.annotation.*;
import java.io.*;

@WebServlet(
    urlPatterns = "/ping",
    initParams  = { /* TODO: declare appName param */ }
)
public class PingServlet extends GenericServlet {

    private String appName;

    @Override
    public void init() throws ServletException {
        // TODO: read appName init param
    }

    @Override
    public void service(ServletRequest req, ServletResponse res)
            throws ServletException, IOException {
        // TODO: write response
    }
}`,
      `import jakarta.servlet.*;
import jakarta.servlet.annotation.*;
import java.io.*;

@WebServlet(
    urlPatterns = "/ping",
    initParams  = {
        @WebInitParam(name = "appName", value = "MyApp")
    }
)
public class PingServlet extends GenericServlet {

    private String appName;

    @Override
    public void init() throws ServletException {
        appName = getInitParameter("appName");
    }

    @Override
    public void service(ServletRequest req, ServletResponse res)
            throws ServletException, IOException {
        res.setContentType("text/plain;charset=UTF-8");
        res.getWriter().println("pong from " + appName);
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 4. http-servlet
// ─────────────────────────────────────────────
const TOPIC_HTTP_SERVLET = {
  id: "http-servlet",
  title: "HttpServlet",
  courseId: "java-advanced",
  section: "servlets",
  prev: "generic-servlet",
  next: "servlet-config",
  introduction:
    "HttpServlet extends GenericServlet and is the class you will extend for every HTTP-based web application. " +
    "It overrides service() to cast the generic request/response to their HTTP-specific subtypes and then " +
    "dispatches to the correct doXxx() method based on the HTTP method string (GET, POST, PUT, DELETE, HEAD, OPTIONS, TRACE). " +
    "Understanding GET vs POST — their semantics, differences, and when to use each — is a fundamental web-development skill.",
  realWorldAnalogy: {
    title: "Post Office Counter",
    body:
      "HttpServlet's service() is like a post-office counter manager who looks at what kind of parcel is being handed in " +
      "(GET, POST, PUT...) and routes it to the correct specialist window. " +
      "doGet handles enquiries (read-only, like asking for a parcel status), " +
      "doPost handles submissions (writing, like dropping off a new parcel), " +
      "doDelete handles cancellations, and so on.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "HTTP Method Dispatch in service()",
      explanation:
        "HttpServlet.service() casts ServletRequest/ServletResponse to HttpServletRequest/HttpServletResponse, " +
        "reads the HTTP method via getMethod(), and calls the corresponding protected doXxx() method. " +
        "If you override service() directly you bypass this dispatch — rarely what you want. " +
        "Override the individual doXxx() methods instead.",
      code:
`// Simplified HttpServlet dispatch (from the JDK source)
protected void service(HttpServletRequest req,
                       HttpServletResponse res)
        throws ServletException, IOException {

    String method = req.getMethod();
    switch (method) {
        case "GET"     -> doGet(req, res);
        case "POST"    -> doPost(req, res);
        case "PUT"     -> doPut(req, res);
        case "DELETE"  -> doDelete(req, res);
        case "HEAD"    -> doHead(req, res);
        case "OPTIONS" -> doOptions(req, res);
        case "TRACE"   -> doTrace(req, res);
        default        -> res.sendError(
                            HttpServletResponse.SC_NOT_IMPLEMENTED);
    }
}`,
    },
    {
      step: 2,
      title: "GET vs POST",
      explanation:
        "GET is idempotent: parameters appear in the URL query string (visible, bookmarkable, cached by browsers). " +
        "Use GET for read operations (search queries, page navigation). " +
        "POST sends data in the request body — not visible in the URL, not cached, not bookmarked. " +
        "Use POST for write operations (form submissions, login). " +
        "URL length limits (~2 KB) also make POST necessary for large payloads.",
      code:
`@WebServlet("/search")
public class SearchServlet extends HttpServlet {

    // GET /search?q=java&page=2  — idempotent, bookmarkable
    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        String query = req.getParameter("q");
        String page  = req.getParameter("page");
        res.setContentType("text/html;charset=UTF-8");
        res.getWriter().println("<p>Results for: " + query +
                                " (page " + page + ")</p>");
    }

    // POST /search — body contains form data, not in URL
    @Override
    protected void doPost(HttpServletRequest req,
                          HttpServletResponse res)
            throws IOException {
        String keyword = req.getParameter("keyword");
        // process and respond ...
    }
}`,
    },
    {
      step: 3,
      title: "Sending an HTTP Response",
      explanation:
        "Always set the content type before writing any content. " +
        "Use res.setContentType() to declare MIME type + charset. " +
        "Use res.getWriter() for character (text/HTML) responses or res.getOutputStream() for binary data. " +
        "Set the HTTP status code with res.setStatus() or sendError(); the default is 200 OK. " +
        "You can also set response headers with res.setHeader().",
      code:
`@Override
protected void doGet(HttpServletRequest req,
                     HttpServletResponse res)
        throws IOException {

    // 1. Set content type BEFORE getting the writer
    res.setContentType("text/html;charset=UTF-8");

    // 2. Optional: custom status & headers
    res.setStatus(HttpServletResponse.SC_OK);          // 200
    res.setHeader("X-Powered-By", "MyServletApp");

    // 3. Write body using PrintWriter
    PrintWriter out = res.getWriter();
    out.println("<!DOCTYPE html><html><head>");
    out.println("<title>Hello</title></head><body>");
    out.println("<h1>Hello, Servlet!</h1>");
    out.println("</body></html>");

    // PrintWriter is flushed/closed automatically by the container
}`,
    },
  ],
  keyTakeaways: [
    "HttpServlet extends GenericServlet and dispatches HTTP requests to doGet, doPost, doPut, doDelete, etc.",
    "Override doXxx() methods — not service() directly — to handle specific HTTP verbs.",
    "GET: idempotent, parameters in URL, bookmarkable, cached. Use for reads.",
    "POST: body data, not cached, not in URL. Use for writes/sensitive data.",
    "Always call res.setContentType() before writing the response body.",
    "Use res.getWriter() for text; res.getOutputStream() for binary data.",
  ],
  practiceQuestions: [
    mcq(
      "http-servlet-mcq1",
      "Which HTTP method is idempotent and sends parameters in the URL query string?",
      [
        "POST",
        "PUT",
        "GET",
        "DELETE",
      ],
      "GET",
      "GET is idempotent (calling it multiple times produces the same result) and appends parameters to the URL. This makes GET responses bookmarkable and cacheable. POST sends data in the request body and is not idempotent in the REST sense."
    ),
    mcq(
      "http-servlet-mcq2",
      "What happens if you call res.getWriter() before res.setContentType() in a servlet response?",
      [
        "A NullPointerException is thrown.",
        "The container throws IllegalStateException.",
        "The response may use a default content type instead of the intended one, potentially causing incorrect behaviour in the browser.",
        "Nothing — content type is always ignored.",
      ],
      "The response may use a default content type instead of the intended one, potentially causing incorrect behaviour in the browser.",
      "Once the writer is obtained the headers may already be committed. Best practice is to always set the content type first so the browser correctly interprets the response."
    ),
    coding(
      "http-servlet-coding1",
      "Create an HttpServlet mapped to '/calculator' that handles GET requests. It reads two query parameters 'a' and 'b' (integers) and 'op' ('add', 'sub', 'mul', 'div'). Respond with a plain-text result like '3 + 4 = 7'. Return HTTP 400 with an error message for missing params or division by zero.",
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/calculator")
public class CalculatorServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        // TODO: read a, b, op params
        // TODO: compute result, handle errors
        // TODO: write plain-text response
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/calculator")
public class CalculatorServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        res.setContentType("text/plain;charset=UTF-8");
        String aStr = req.getParameter("a");
        String bStr = req.getParameter("b");
        String op   = req.getParameter("op");

        if (aStr == null || bStr == null || op == null) {
            res.sendError(HttpServletResponse.SC_BAD_REQUEST,
                          "Missing parameter(s): a, b, op required.");
            return;
        }

        int a, b;
        try {
            a = Integer.parseInt(aStr);
            b = Integer.parseInt(bStr);
        } catch (NumberFormatException e) {
            res.sendError(HttpServletResponse.SC_BAD_REQUEST,
                          "Parameters a and b must be integers.");
            return;
        }

        String symbol;
        int result;
        switch (op) {
            case "add" -> { symbol = "+"; result = a + b; }
            case "sub" -> { symbol = "-"; result = a - b; }
            case "mul" -> { symbol = "*"; result = a * b; }
            case "div" -> {
                if (b == 0) {
                    res.sendError(HttpServletResponse.SC_BAD_REQUEST,
                                  "Division by zero.");
                    return;
                }
                symbol = "/"; result = a / b;
            }
            default -> {
                res.sendError(HttpServletResponse.SC_BAD_REQUEST,
                              "Unknown op: " + op);
                return;
            }
        }
        res.getWriter().println(a + " " + symbol + " " + b + " = " + result);
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 5. servlet-config
// ─────────────────────────────────────────────
const TOPIC_SERVLET_CONFIG = {
  id: "servlet-config",
  title: "Servlet Config and Context",
  courseId: "java-advanced",
  section: "servlets",
  prev: "http-servlet",
  next: "request-response",
  introduction:
    "Two configuration objects are central to every servlet application: ServletConfig and ServletContext. " +
    "ServletConfig is per-servlet — it carries init parameters specific to one servlet, declared in @WebServlet or web.xml. " +
    "ServletContext is per-web-application — it is shared among all servlets in the same .war and carries " +
    "application-level init parameters, shared attributes, and utility methods like getRealPath() and getMimeType(). " +
    "Understanding which scope to use prevents both under-sharing and accidental data leakage.",
  realWorldAnalogy: {
    title: "Office Building",
    body:
      "ServletConfig is like the personalised desk setup of a single employee (their own monitor, keyboard preferences). " +
      "ServletContext is the building's shared infrastructure: the shared printer, the Wi-Fi password, the cafeteria. " +
      "Every employee in the building (every servlet in the .war) can access the shared building facilities, " +
      "but each employee's desk is their own.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "ServletConfig — Per-Servlet Init Parameters",
      explanation:
        "ServletConfig holds init parameters declared for a specific servlet. " +
        "Access it via getServletConfig() or the inherited getInitParameter() from GenericServlet. " +
        "Declare params with @WebInitParam inside @WebServlet or with <init-param> in web.xml. " +
        "These params are read-only at runtime and visible only to the servlet they are declared on.",
      code:
`@WebServlet(
    urlPatterns = "/report",
    initParams  = {
        @WebInitParam(name = "format",  value = "PDF"),
        @WebInitParam(name = "maxRows", value = "500")
    }
)
public class ReportServlet extends HttpServlet {

    private String format;
    private int    maxRows;

    @Override
    public void init() throws ServletException {
        // getInitParameter() is a GenericServlet convenience
        // delegating to getServletConfig().getInitParameter()
        format  = getInitParameter("format");
        maxRows = Integer.parseInt(getInitParameter("maxRows"));
    }

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res) throws IOException {
        res.getWriter().println("format=" + format +
                                " maxRows=" + maxRows);
    }
}`,
    },
    {
      step: 2,
      title: "ServletContext — Application-Wide Shared State",
      explanation:
        "ServletContext (retrieved via getServletContext()) is shared by every servlet, filter, and listener in the web app. " +
        "Context init parameters (declared in web.xml <context-param>) are read with context.getInitParameter(). " +
        "Shared runtime state is stored with context.setAttribute() / getAttribute() / removeAttribute(). " +
        "Other useful methods: getRealPath() (filesystem path), getMimeType() (MIME for a filename), log().",
      code:
`// Reading application-wide context params (set in web.xml)
// web.xml: <context-param><param-name>dbUrl</param-name>...</context-param>

@Override
public void init() throws ServletException {
    ServletContext ctx = getServletContext();

    String dbUrl = ctx.getInitParameter("dbUrl");   // read-only config
    ctx.log("Connecting to DB: " + dbUrl);

    // Store a shared object for all servlets to use
    ctx.setAttribute("sharedCache", new ConcurrentHashMap<>());
}

// In another servlet or filter:
@SuppressWarnings("unchecked")
Map<String, Object> cache =
    (Map<String, Object>) getServletContext()
                              .getAttribute("sharedCache");`,
    },
    {
      step: 3,
      title: "Scope Comparison and Context Listeners",
      explanation:
        "ServletConfig scope: single servlet, init params only, available after init(). " +
        "ServletContext scope: entire web app, init params + mutable attributes, available for the app's lifetime. " +
        "To execute code when the context starts or stops (e.g., create/close a DB connection pool), " +
        "implement ServletContextListener and register it with @WebListener.",
      code:
`@WebListener
public class AppStartupListener
        implements jakarta.servlet.ServletContextListener {

    @Override
    public void contextInitialized(ServletContextEvent sce) {
        ServletContext ctx = sce.getServletContext();
        // Runs on app startup — ideal for DB pool initialisation
        DataSource ds = buildDataSource(ctx.getInitParameter("dbUrl"));
        ctx.setAttribute("dataSource", ds);
        ctx.log("Application started, DataSource ready.");
    }

    @Override
    public void contextDestroyed(ServletContextEvent sce) {
        // Runs on app shutdown — close the pool
        DataSource ds = (DataSource)
                sce.getServletContext().getAttribute("dataSource");
        if (ds instanceof AutoCloseable) {
            try { ((AutoCloseable) ds).close(); }
            catch (Exception ignored) {}
        }
    }
}`,
    },
  ],
  keyTakeaways: [
    "ServletConfig is per-servlet; holds init params declared in @WebServlet or web.xml for that servlet only.",
    "ServletContext is per-web-app; shared by all servlets, filters, and listeners in the same .war.",
    "Context init params (<context-param> in web.xml) are read via context.getInitParameter().",
    "Shared mutable state lives in context attributes (setAttribute/getAttribute).",
    "Implement ServletContextListener (@WebListener) to run code at application startup and shutdown.",
    "Never store request-scoped data in the context — it is shared and will cause race conditions.",
  ],
  practiceQuestions: [
    mcq(
      "servlet-config-mcq1",
      "Which object should you use to share a database connection pool across all servlets in a web application?",
      [
        "ServletConfig — store it as an init parameter.",
        "HttpSession — store it in the user's session.",
        "ServletContext — store it as a context attribute.",
        "HttpServletRequest — store it as a request attribute.",
      ],
      "ServletContext — store it as a context attribute.",
      "ServletContext is application-scoped and shared by all servlets, filters, and listeners. It is the right place to store shared resources like connection pools. ServletConfig is per-servlet, HttpSession is per-user, and HttpServletRequest is per-request."
    ),
    mcq(
      "servlet-config-mcq2",
      "How do you declare an application-level (not per-servlet) init parameter visible to all servlets?",
      [
        "Add a @WebInitParam to every @WebServlet annotation.",
        "Declare a <context-param> element in web.xml and read it via ServletContext.getInitParameter().",
        "Declare a static field in HttpServlet.",
        "Use getServletConfig().getInitParameter() from any servlet.",
      ],
      "Declare a <context-param> element in web.xml and read it via ServletContext.getInitParameter().",
      "<context-param> in web.xml creates an application-wide parameter accessible from any servlet via getServletContext().getInitParameter(). @WebInitParam on @WebServlet is per-servlet only."
    ),
    coding(
      "servlet-config-coding1",
      "Write a ServletContextListener that reads a context init parameter 'appVersion' on startup, stores it as a context attribute 'version', and logs 'App v<version> started'. Also log 'App stopped' on shutdown.",
      `import jakarta.servlet.*;
import jakarta.servlet.annotation.WebListener;

@WebListener
public class VersionListener implements ServletContextListener {

    @Override
    public void contextInitialized(ServletContextEvent sce) {
        // TODO: read appVersion param, store as attribute, log
    }

    @Override
    public void contextDestroyed(ServletContextEvent sce) {
        // TODO: log shutdown message
    }
}`,
      `import jakarta.servlet.*;
import jakarta.servlet.annotation.WebListener;

@WebListener
public class VersionListener implements ServletContextListener {

    @Override
    public void contextInitialized(ServletContextEvent sce) {
        ServletContext ctx = sce.getServletContext();
        String version = ctx.getInitParameter("appVersion");
        ctx.setAttribute("version", version);
        ctx.log("App v" + version + " started");
    }

    @Override
    public void contextDestroyed(ServletContextEvent sce) {
        sce.getServletContext().log("App stopped");
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 6. request-response
// ─────────────────────────────────────────────
const TOPIC_REQUEST_RESPONSE = {
  id: "request-response",
  title: "Request and Response Objects",
  courseId: "java-advanced",
  section: "servlets",
  prev: "servlet-config",
  next: "servlet-session",
  introduction:
    "HttpServletRequest and HttpServletResponse are the two objects through which a servlet communicates with the client. " +
    "Request carries everything the browser sent: parameters, headers, cookies, session, body, and metadata. " +
    "Response lets you set the status code, headers, cookies, and write the body. " +
    "A critical architectural decision you will make repeatedly is: " +
    "sendRedirect() (client-side, 302 response) vs RequestDispatcher.forward() (server-side, same request).",
  realWorldAnalogy: {
    title: "Hotel Concierge",
    body:
      "HttpServletRequest is the guest's written request note to the concierge (containing their name, room number, special needs). " +
      "HttpServletResponse is the concierge's reply envelope. " +
      "sendRedirect() is like the concierge saying 'I can't help — please go to room 404 down the hall' (the guest walks there themselves). " +
      "forward() is like the concierge quietly handing the note to a colleague behind the desk and the colleague answers the guest directly — the guest never knows.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "HttpServletRequest Key Methods",
      explanation:
        "getParameter(name) retrieves a single query/form parameter; getParameterValues(name) retrieves multiple values (checkboxes). " +
        "getHeader(name) reads an HTTP request header. getMethod() returns GET/POST/etc. " +
        "getSession() or getSession(true) returns/creates an HttpSession. " +
        "getAttribute/setAttribute store request-scoped objects (useful between forward() hops). " +
        "getRequestURL() returns the full URL; getRemoteAddr() returns the client IP.",
      code:
`protected void doPost(HttpServletRequest req,
                       HttpServletResponse res)
        throws IOException {

    // Single-value param
    String username = req.getParameter("username");

    // Multi-value param (e.g. checkboxes)
    String[] hobbies = req.getParameterValues("hobby");

    // Request headers
    String userAgent = req.getHeader("User-Agent");
    String contentType = req.getHeader("Content-Type");

    // Client metadata
    String clientIp  = req.getRemoteAddr();
    String method    = req.getMethod();             // "POST"
    StringBuffer url = req.getRequestURL();         // full URL

    // Request-scoped attribute (survives forward)
    req.setAttribute("currentUser", username);
}`,
    },
    {
      step: 2,
      title: "HttpServletResponse Key Methods",
      explanation:
        "setContentType() sets the MIME type and charset. setStatus() sets the HTTP status code. " +
        "sendError(code, msg) sends an error response and commits it. " +
        "getWriter() returns a PrintWriter for text; getOutputStream() for binary. " +
        "setHeader/addHeader set response headers. addCookie() attaches a cookie. " +
        "sendRedirect(url) sends a 302 redirect, telling the browser to make a new GET request.",
      code:
`protected void doGet(HttpServletRequest req,
                     HttpServletResponse res)
        throws IOException {

    res.setContentType("application/json;charset=UTF-8");
    res.setStatus(HttpServletResponse.SC_OK);          // 200
    res.setHeader("Cache-Control", "no-store");
    res.addCookie(new Cookie("visited", "true"));

    // Write JSON body
    PrintWriter out = res.getWriter();
    out.println("{\"status\":\"ok\",\"user\":\"Alice\"}");

    // OR redirect the browser
    // res.sendRedirect("/dashboard");  // 302 to /dashboard
}`,
    },
    {
      step: 3,
      title: "sendRedirect vs RequestDispatcher.forward",
      explanation:
        "sendRedirect(url): server returns 302, browser makes a NEW request to the given URL. " +
        "The URL in the address bar changes. Request attributes are lost. Can redirect to external URLs. " +
        "RequestDispatcher.forward(req, res): the container routes the SAME request to another resource (servlet/JSP) internally. " +
        "URL in browser does NOT change. Request attributes survive. Cannot go to external URLs. " +
        "Rule of thumb: use forward() for internal dispatch (e.g., servlet to JSP view); use sendRedirect() after a successful POST (PRG pattern).",
      code:
`// sendRedirect: client-side, new request
res.sendRedirect("/login?error=1");  // browser makes GET /login?error=1
// request attributes are GONE in the new request

// RequestDispatcher.forward: server-side, same request
req.setAttribute("userList", userService.findAll());
RequestDispatcher rd = req.getRequestDispatcher("/WEB-INF/users.jsp");
rd.forward(req, res);
// users.jsp receives the same req and can read "userList" attribute
// Browser still shows the original URL

// PRG Pattern (Post/Redirect/Get)
// doPost processes form → sendRedirect to doGet page
// Prevents duplicate form submission on browser refresh
protected void doPost(HttpServletRequest req,
                      HttpServletResponse res) throws IOException {
    userService.save(req.getParameter("name"));
    res.sendRedirect(req.getContextPath() + "/users");  // PRG
}`,
    },
  ],
  keyTakeaways: [
    "HttpServletRequest: use getParameter() for query/form params, getHeader() for headers, getSession() for sessions.",
    "HttpServletResponse: set content type first, then write body via getWriter() or getOutputStream().",
    "sendRedirect() sends HTTP 302; browser makes a new GET request — URL changes, request attributes are lost.",
    "RequestDispatcher.forward() routes the same request internally — URL does not change, attributes survive.",
    "Use the PRG (Post-Redirect-Get) pattern to prevent duplicate form submissions on refresh.",
    "getParameterValues() returns all values for a parameter name (e.g., multiple checkboxes with the same name).",
  ],
  practiceQuestions: [
    mcq(
      "request-response-mcq1",
      "After a successful POST form submission (e.g., saving a record), which technique prevents the browser from resubmitting the form on page refresh?",
      [
        "RequestDispatcher.forward() to a confirmation JSP.",
        "res.setStatus(200) after saving.",
        "res.sendRedirect() to a GET page (Post-Redirect-Get pattern).",
        "req.setAttribute('saved', true) and forward.",
      ],
      "res.sendRedirect() to a GET page (Post-Redirect-Get pattern).",
      "After a POST, sendRedirect() instructs the browser to make a fresh GET request. Refreshing the GET page is harmless. Using forward() leaves the browser on the POST URL, so a refresh would re-send the POST data."
    ),
    mcq(
      "request-response-mcq2",
      "Which statement about RequestDispatcher.forward() is correct?",
      [
        "It sends a 301 redirect to the browser.",
        "The browser's address bar shows the forwarded URL.",
        "The forwarding happens on the server; the browser URL does not change and request attributes are preserved.",
        "It can forward requests to external domains.",
      ],
      "The forwarding happens on the server; the browser URL does not change and request attributes are preserved.",
      "forward() is entirely server-side. The same request and response objects are passed to the target resource. The browser never sees the forwarded URL, and all request attributes set before the forward() are available to the target."
    ),
    coding(
      "request-response-coding1",
      "Write a servlet at '/login' that handles POST. If the parameter 'username' equals 'admin' and 'password' equals 'secret', store the username as a request attribute and forward to '/WEB-INF/welcome.jsp'. Otherwise, redirect to '/login?error=1'.",
      `import jakarta.servlet.http.*;
import jakarta.servlet.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/login")
public class LoginServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest req,
                          HttpServletResponse res)
            throws ServletException, IOException {
        // TODO: read username and password params
        // TODO: validate credentials
        // TODO: forward or redirect accordingly
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/login")
public class LoginServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest req,
                          HttpServletResponse res)
            throws ServletException, IOException {
        String username = req.getParameter("username");
        String password = req.getParameter("password");

        if ("admin".equals(username) && "secret".equals(password)) {
            req.setAttribute("username", username);
            RequestDispatcher rd =
                    req.getRequestDispatcher("/WEB-INF/welcome.jsp");
            rd.forward(req, res);
        } else {
            res.sendRedirect(req.getContextPath() + "/login?error=1");
        }
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 7. servlet-session
// ─────────────────────────────────────────────
const TOPIC_SERVLET_SESSION = {
  id: "servlet-session",
  title: "Session Management",
  courseId: "java-advanced",
  section: "servlets",
  prev: "request-response",
  next: "servlet-cookies",
  introduction:
    "HTTP is a stateless protocol — each request is independent and the server remembers nothing about previous requests by default. " +
    "Session management is the mechanism by which web applications maintain state across multiple requests from the same user. " +
    "Java EE/Jakarta EE provides HttpSession as the primary session-management abstraction, built on top of lower-level techniques " +
    "(cookies, URL rewriting, hidden fields). Understanding when and how to use sessions — and how to keep them secure — is essential for every web developer.",
  realWorldAnalogy: {
    title: "Shopping Cart Ticket",
    body:
      "Imagine a supermarket where every customer is anonymous (HTTP is stateless). " +
      "The store gives each customer a numbered ticket when they walk in. " +
      "Every time a customer adds an item to the trolley, they show their ticket number and the store looks up their trolley in the back room. " +
      "HttpSession is that back room storage; the session ID on the cookie/URL is the ticket number. " +
      "When the customer checks out (invalidate()) or the store closes (server shutdown), the trolley is discarded.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Why Sessions? HTTP is Stateless",
      explanation:
        "Without session management, every HTTP request arrives with no context. " +
        "Four common tracking techniques exist: Cookies (most common), URL rewriting (fallback when cookies disabled), " +
        "Hidden form fields (form-only), and HttpSession (server-side, recommended). " +
        "HttpSession stores data on the server; only a session ID is sent to the client (typically as a JSESSIONID cookie).",
      code:
`/*
 * Stateless problem:
 *   GET /cart         → server has no idea who this is
 *   POST /cart/add    → server has no idea this is the same person
 *
 * Session solution:
 *   GET /cart         → server creates session, sends JSESSIONID cookie
 *   POST /cart/add    → browser sends JSESSIONID cookie back
 *                       server looks up session → finds cart → adds item
 *
 * Four session-tracking techniques:
 *  1. Cookies (JSESSIONID cookie)         — default, most common
 *  2. URL rewriting   (/cart;jsessionid=x) — fallback when cookies off
 *  3. Hidden form fields                  — form-only, not links
 *  4. HttpSession (server-side store)     — Java abstraction over 1/2/3
 */`,
    },
    {
      step: 2,
      title: "HttpSession API",
      explanation:
        "Obtain a session with req.getSession() (create if needed) or req.getSession(false) (null if no existing session). " +
        "Store objects with setAttribute(name, value); retrieve with getAttribute(name); remove with removeAttribute(name). " +
        "getId() returns the unique session ID. " +
        "setMaxInactiveInterval(seconds) sets the idle timeout (negative = never expire). " +
        "invalidate() destroys the session immediately (use on logout).",
      code:
`// Login: create session and store user
protected void doPost(HttpServletRequest req,
                      HttpServletResponse res)
        throws IOException {
    HttpSession session = req.getSession(true); // create new session
    session.setAttribute("loggedInUser", req.getParameter("username"));
    session.setMaxInactiveInterval(30 * 60); // 30 minutes idle timeout
    res.sendRedirect("/dashboard");
}

// Dashboard: read from session
protected void doGet(HttpServletRequest req,
                     HttpServletResponse res)
        throws IOException {
    HttpSession session = req.getSession(false); // null if not logged in
    if (session == null || session.getAttribute("loggedInUser") == null) {
        res.sendRedirect("/login");
        return;
    }
    String user = (String) session.getAttribute("loggedInUser");
    res.getWriter().println("Welcome, " + user);
}

// Logout: destroy session
protected void doPost_logout(HttpServletRequest req,
                              HttpServletResponse res)
        throws IOException {
    HttpSession session = req.getSession(false);
    if (session != null) session.invalidate();
    res.sendRedirect("/login");
}`,
    },
    {
      step: 3,
      title: "Session Scope vs Application Scope",
      explanation:
        "Session scope (HttpSession.setAttribute) stores data per-user, per-browser-session. " +
        "Application scope (ServletContext.setAttribute) stores data shared across all users. " +
        "Request scope (HttpServletRequest.setAttribute) stores data for a single request (until forward/response). " +
        "Choose the narrowest scope: prefer request then session then application to minimise memory usage and avoid stale data.",
      code:
`// Request scope — lives for one request
req.setAttribute("searchResults", results);

// Session scope — lives until session expires or invalidate()
req.getSession().setAttribute("cart", userCart);

// Application scope — lives for the life of the web app
getServletContext().setAttribute("siteConfig", config);

/*
 * Memory footprint grows:
 *   request (smallest) < session < application (largest)
 *
 * Rule: use the narrowest scope that satisfies the requirement.
 * Storing large objects in session causes memory pressure on the server.
 */`,
    },
  ],
  keyTakeaways: [
    "HTTP is stateless; sessions provide per-user continuity across multiple requests.",
    "HttpSession is the recommended Java abstraction; the session ID is typically sent as a JSESSIONID cookie.",
    "req.getSession(true) creates or returns existing session; req.getSession(false) returns null if none exists.",
    "Always call session.invalidate() on logout to destroy the session and prevent session hijacking.",
    "setMaxInactiveInterval() controls idle timeout; default is container-specific (often 30 minutes).",
    "Use the narrowest scope: request < session < application.",
  ],
  practiceQuestions: [
    mcq(
      "servlet-session-mcq1",
      "What does req.getSession(false) return if no session currently exists for the request?",
      [
        "A new empty HttpSession.",
        "null.",
        "The application-level ServletContext.",
        "It throws an IllegalStateException.",
      ],
      "null.",
      "req.getSession(false) returns null when no existing session is associated with the request. req.getSession() or req.getSession(true) creates a new session if none exists."
    ),
    mcq(
      "servlet-session-mcq2",
      "Which HttpSession method should you call on user logout to completely destroy the session?",
      [
        "session.setAttribute('loggedIn', false)",
        "session.removeAttribute('user')",
        "session.invalidate()",
        "session.setMaxInactiveInterval(0)",
      ],
      "session.invalidate()",
      "invalidate() destroys the session and unbinds all objects stored in it. Simply removing an attribute or setting a flag leaves the session alive, which is a security risk. setMaxInactiveInterval(0) may cause immediate expiry in some containers but is not the standard logout mechanism."
    ),
    coding(
      "servlet-session-coding1",
      "Write a servlet at '/counter' that counts how many times the current user (session) has visited the page. Display 'Visit count: N'. If this is a new session, start at 1.",
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/counter")
public class VisitCounterServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        // TODO: get or create session
        // TODO: read visitCount attribute, default 0
        // TODO: increment and store back
        // TODO: write response
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/counter")
public class VisitCounterServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        HttpSession session = req.getSession(true);
        Integer count = (Integer) session.getAttribute("visitCount");
        if (count == null) count = 0;
        count++;
        session.setAttribute("visitCount", count);

        res.setContentType("text/plain;charset=UTF-8");
        res.getWriter().println("Visit count: " + count);
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 8. servlet-cookies
// ─────────────────────────────────────────────
const TOPIC_SERVLET_COOKIES = {
  id: "servlet-cookies",
  title: "Cookies",
  courseId: "java-advanced",
  section: "servlets",
  prev: "servlet-session",
  next: "url-rewriting",
  introduction:
    "Cookies are small name-value pairs stored by the browser and sent back to the server on every subsequent request to the same domain. " +
    "They are the most common mechanism for implementing sessions (JSESSIONID cookie) and for persisting user preferences. " +
    "The Java Servlet API provides the Cookie class in jakarta.servlet.http for creating, reading, and configuring cookies. " +
    "Important attributes — Max-Age, Path, Domain, Secure, HttpOnly — control a cookie's behaviour and security.",
  realWorldAnalogy: {
    title: "Loyalty Card",
    body:
      "A cookie is like a loyalty card a coffee shop gives you on your first visit. " +
      "You carry the card in your wallet (browser stores the cookie). " +
      "Every time you return, you hand the card to the barista (browser sends the cookie) " +
      "and they look up your preferences without asking again. " +
      "A session cookie is like a card you throw away when you leave the shop; " +
      "a persistent cookie is a durable card that remains in your wallet for months.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating and Sending Cookies",
      explanation:
        "Instantiate Cookie(name, value), configure attributes, then add to the response with response.addCookie(). " +
        "setMaxAge(seconds): 0 = delete immediately, negative = session cookie (browser-lifetime), positive = persistent cookie. " +
        "setPath() restricts which URLs trigger the cookie being sent. " +
        "setSecure(true) restricts the cookie to HTTPS connections only.",
      code:
`// Create a persistent cookie lasting 7 days
Cookie pref = new Cookie("theme", "dark");
pref.setMaxAge(7 * 24 * 60 * 60);  // 604800 seconds
pref.setPath("/");                  // sent with all requests to this app
pref.setSecure(true);               // HTTPS only
pref.setHttpOnly(true);             // not accessible to JavaScript
res.addCookie(pref);

// Session cookie (deleted when browser closes)
Cookie sessionCookie = new Cookie("tempData", "xyz");
sessionCookie.setMaxAge(-1);        // negative = session cookie
res.addCookie(sessionCookie);

// Delete a cookie by setting Max-Age to 0
Cookie delete = new Cookie("theme", "");
delete.setMaxAge(0);
delete.setPath("/");
res.addCookie(delete);`,
    },
    {
      step: 2,
      title: "Reading Cookies from the Request",
      explanation:
        "request.getCookies() returns an array of Cookie objects (or null if none exist). " +
        "Iterate the array to find the cookie by name. " +
        "There is no direct getCookie(name) method — you must loop or use a utility. " +
        "Cookie values are plain strings; encode sensitive data or avoid storing it in cookies at all.",
      code:
`protected void doGet(HttpServletRequest req,
                     HttpServletResponse res)
        throws IOException {

    String theme = "light"; // default

    Cookie[] cookies = req.getCookies();
    if (cookies != null) {
        for (Cookie c : cookies) {
            if ("theme".equals(c.getName())) {
                theme = c.getValue();
                break;
            }
        }
    }

    res.setContentType("text/html;charset=UTF-8");
    res.getWriter().println("<body style='background:" +
            (theme.equals("dark") ? "#222" : "#fff") + "'>" +
            "Theme: " + theme + "</body>");
}`,
    },
    {
      step: 3,
      title: "Security Attributes and Limitations",
      explanation:
        "HttpOnly: cookie is not accessible via document.cookie (prevents XSS theft). " +
        "Secure: cookie is only sent over HTTPS. " +
        "SameSite (set via response header since Java Cookie does not expose it directly): prevents CSRF. " +
        "Size limit: ~4 KB per cookie; ~20 cookies per domain (browser-dependent). " +
        "First-party cookies: set by the domain the user is visiting. " +
        "Third-party cookies: set by a different domain (used for tracking; increasingly blocked by browsers).",
      code:
`// HttpOnly and Secure: set on the Cookie object
Cookie auth = new Cookie("authToken", token);
auth.setHttpOnly(true);   // blocks JavaScript access
auth.setSecure(true);     // HTTPS only
auth.setMaxAge(3600);     // 1 hour
auth.setPath("/");
res.addCookie(auth);

// SameSite must be set via a raw header (Servlet API has no setter)
res.setHeader("Set-Cookie",
    "authToken=" + token +
    "; Max-Age=3600; Path=/; Secure; HttpOnly; SameSite=Strict");

/*
 * Cookie limitations:
 *  - ~4 KB size limit per cookie
 *  - ~20-50 cookies per domain (browser-dependent)
 *  - Stored on client → do NOT store sensitive data in plaintext
 *  - Users can delete cookies → do not rely on them for critical state
 */`,
    },
  ],
  keyTakeaways: [
    "Cookie(name, value) creates a cookie; response.addCookie() sends it to the browser.",
    "setMaxAge(seconds): negative = session cookie, 0 = delete, positive = persistent.",
    "request.getCookies() returns all cookies as an array; iterate to find by name.",
    "setHttpOnly(true) prevents JavaScript access (XSS mitigation); setSecure(true) limits to HTTPS.",
    "Cookies are limited to ~4 KB; never store sensitive data in plaintext cookies.",
    "Use SameSite attribute (via raw Set-Cookie header) to defend against CSRF attacks.",
  ],
  practiceQuestions: [
    mcq(
      "servlet-cookies-mcq1",
      "What does setMaxAge(0) do to a cookie?",
      [
        "Makes it a session cookie that expires when the browser closes.",
        "Sets the cookie to never expire.",
        "Instructs the browser to delete the cookie immediately.",
        "Pauses the cookie's expiry timer.",
      ],
      "Instructs the browser to delete the cookie immediately.",
      "A Max-Age of 0 tells the browser to delete the cookie. A negative value creates a session cookie (no Max-Age header sent). A positive value creates a persistent cookie with that many seconds of lifetime."
    ),
    mcq(
      "servlet-cookies-mcq2",
      "Which cookie attribute prevents client-side JavaScript from reading the cookie's value, helping mitigate XSS attacks?",
      [
        "Secure",
        "SameSite",
        "HttpOnly",
        "Path",
      ],
      "HttpOnly",
      "HttpOnly marks the cookie so that browsers do not expose it via document.cookie or XMLHttpRequest headers initiated by scripts. This prevents XSS attacks from stealing session tokens. Secure only restricts the transport to HTTPS."
    ),
    coding(
      "servlet-cookies-coding1",
      "Write a servlet at '/theme' that handles GET requests. If a 'theme' cookie exists, read it and respond with 'Current theme: <value>'. If not, set a persistent 'theme' cookie with value 'light' (30 days, HttpOnly, path '/') and respond with 'Theme set to: light'.",
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/theme")
public class ThemeServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        // TODO: look for "theme" cookie
        // TODO: if found, print its value
        // TODO: if not found, create and send cookie, print message
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/theme")
public class ThemeServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        res.setContentType("text/plain;charset=UTF-8");
        String themeValue = null;
        Cookie[] cookies = req.getCookies();
        if (cookies != null) {
            for (Cookie c : cookies) {
                if ("theme".equals(c.getName())) {
                    themeValue = c.getValue();
                    break;
                }
            }
        }
        if (themeValue != null) {
            res.getWriter().println("Current theme: " + themeValue);
        } else {
            Cookie theme = new Cookie("theme", "light");
            theme.setMaxAge(30 * 24 * 60 * 60); // 30 days
            theme.setHttpOnly(true);
            theme.setPath("/");
            res.addCookie(theme);
            res.getWriter().println("Theme set to: light");
        }
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 9. url-rewriting
// ─────────────────────────────────────────────
const TOPIC_URL_REWRITING = {
  id: "url-rewriting",
  title: "URL Rewriting",
  courseId: "java-advanced",
  section: "servlets",
  prev: "servlet-cookies",
  next: "hidden-fields",
  introduction:
    "URL rewriting is a session-tracking technique that appends the session ID directly to every URL in the page " +
    "(e.g., /cart;jsessionid=ABC123). When the browser follows a link or submits a form, it sends the session ID " +
    "back as part of the URL instead of as a cookie. This is the standard fallback when cookies are disabled. " +
    "The Servlet API provides response.encodeURL() and response.encodeRedirectURL() to automate this process. " +
    "Despite its utility, URL rewriting has significant security and usability drawbacks.",
  realWorldAnalogy: {
    title: "Name Tag on Every Document",
    body:
      "Imagine a conference where attendees do not carry ID badges (cookies disabled). " +
      "Instead, the organiser writes each person's name on every piece of paper they hand them. " +
      "Every time that person hands a document back to any desk, the staff can identify them from the name on the paper. " +
      "It works, but it means the person's name is visible on every document — " +
      "anyone who picks up a dropped document now knows their identity (session ID exposed in URL).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "How URL Rewriting Works",
      explanation:
        "The container appends ;jsessionid=<id> to URLs when it determines cookies may not be available. " +
        "This is a path parameter (after the path, before the query string). " +
        "On the next request, the container reads the session ID from the URL path. " +
        "The developer must ensure every URL in the response is encoded using encodeURL(); " +
        "any bare URL skips session tracking for that link.",
      code:
`/*
 * Without URL rewriting:
 *   <a href="/cart">View Cart</a>
 *   → GET /cart  (no session ID → new session created)
 *
 * With URL rewriting (jsessionid as path parameter):
 *   <a href="/cart;jsessionid=F3A12B9C...">View Cart</a>
 *   → GET /cart;jsessionid=F3A12B9C...
 *     container extracts session ID → finds existing session
 *
 * Note: ;jsessionid=... appears BEFORE the query string:
 *   /search;jsessionid=XYZ?q=java   ← correct
 *   /search?q=java&jsessionid=XYZ   ← some containers also support this
 */`,
    },
    {
      step: 2,
      title: "encodeURL and encodeRedirectURL",
      explanation:
        "response.encodeURL(url) appends the session ID if cookies are disabled (or unknown). " +
        "If cookies are enabled, it returns the URL unchanged. " +
        "Always wrap every URL you write into the response with encodeURL(). " +
        "For URLs passed to sendRedirect(), use encodeRedirectURL() instead. " +
        "This makes the session tracking mode transparent — the same code works regardless of whether cookies are on or off.",
      code:
`protected void doGet(HttpServletRequest req,
                     HttpServletResponse res)
        throws IOException {

    HttpSession session = req.getSession();
    session.setAttribute("cart", "apple,banana");

    res.setContentType("text/html;charset=UTF-8");
    PrintWriter out = res.getWriter();

    // Always encode links so the session ID is appended if needed
    String cartUrl     = res.encodeURL("/cart");
    String checkoutUrl = res.encodeURL("/checkout");

    out.println("<a href='" + cartUrl     + "'>View Cart</a>");
    out.println("<a href='" + checkoutUrl + "'>Checkout</a>");
}

// For redirects
protected void doPost(HttpServletRequest req,
                      HttpServletResponse res)
        throws IOException {
    String redirectUrl = res.encodeRedirectURL("/confirmation");
    res.sendRedirect(redirectUrl);
}`,
    },
    {
      step: 3,
      title: "Drawbacks and Security Risks",
      explanation:
        "URL rewriting has several problems compared to cookies: " +
        "(1) Ugly, long URLs — bad user experience. " +
        "(2) Session ID appears in browser history, server logs, and Referer headers — information leakage. " +
        "(3) If a user shares a URL containing a session ID, the recipient can hijack the session. " +
        "(4) Every single URL in the page must be encoded — easy to miss one. " +
        "Best practice: rely on cookies with HttpOnly+Secure; use URL rewriting only as a last resort.",
      code:
`/*
 * Security risks of URL rewriting:
 *
 * 1. Browser history stores:
 *    https://shop.example.com/cart;jsessionid=SENSITIVE_ID
 *    → session ID persists in history, accessible to other users
 *
 * 2. Server access logs record every requested URL:
 *    "GET /cart;jsessionid=ABC123 HTTP/1.1"
 *    → session IDs in logs → potential insider threat
 *
 * 3. Referer header leaks session ID to third-party sites:
 *    User clicks external link from page with encoded URLs
 *    → Referer: https://shop.example.com/cart;jsessionid=ABC123
 *
 * 4. Session fixation / sharing:
 *    User copies URL from address bar and sends to friend
 *    → friend can use the session ID to access the first user's account
 *
 * Best practice:
 *  - Use cookies (HttpOnly + Secure + SameSite=Strict)
 *  - Fall back to URL rewriting only for cookie-disabled environments
 *  - Always re-issue session ID after login (session fixation defence)
 */`,
    },
  ],
  keyTakeaways: [
    "URL rewriting appends ;jsessionid=<id> to URLs as a fallback when cookies are disabled.",
    "Use response.encodeURL(url) for all hyperlinks and response.encodeRedirectURL(url) for redirects.",
    "If cookies are enabled, encodeURL() returns the URL unchanged — it is safe to call always.",
    "Drawbacks: session ID visible in browser history, server logs, and Referer headers; session hijacking risk.",
    "Prefer cookies with HttpOnly + Secure + SameSite; use URL rewriting only as a fallback.",
  ],
  practiceQuestions: [
    mcq(
      "url-rewriting-mcq1",
      "What does response.encodeURL('/cart') return when the client has cookies enabled?",
      [
        "'/cart;jsessionid=<current-session-id>'",
        "'/cart' unchanged.",
        "A Base64-encoded version of '/cart'.",
        "null, because URL rewriting is unnecessary.",
      ],
      "'/cart' unchanged.",
      "encodeURL() only appends the session ID when cookies are not available (or not yet confirmed). When the container knows cookies are working, it returns the URL as-is. This makes it safe to always call encodeURL() without changing behaviour for cookie-enabled clients."
    ),
    mcq(
      "url-rewriting-mcq2",
      "Which of the following is a security risk specific to URL rewriting for session management?",
      [
        "Cookies can be stolen by JavaScript.",
        "Session IDs appear in browser history and server logs, enabling session hijacking.",
        "The session expires too quickly.",
        "URL parameters are encrypted by default.",
      ],
      "Session IDs appear in browser history and server logs, enabling session hijacking.",
      "When the session ID is part of the URL, it is stored in browser history, server access logs, and can leak via the Referer header to third-party sites. This is a significant security disadvantage compared to HttpOnly cookies."
    ),
    coding(
      "url-rewriting-coding1",
      "Write a servlet at '/links' that creates or retrieves a session, stores attribute 'page' = 'links', then writes an HTML page containing two encoded links: one to '/home' and one to '/profile'. Use encodeURL for both links.",
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/links")
public class LinksServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        // TODO: get or create session, set attribute
        // TODO: write HTML with two encoded links
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/links")
public class LinksServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        HttpSession session = req.getSession(true);
        session.setAttribute("page", "links");

        res.setContentType("text/html;charset=UTF-8");
        PrintWriter out = res.getWriter();

        String homeUrl    = res.encodeURL("/home");
        String profileUrl = res.encodeURL("/profile");

        out.println("<!DOCTYPE html><html><body>");
        out.println("<a href='" + homeUrl    + "'>Home</a><br/>");
        out.println("<a href='" + profileUrl + "'>Profile</a>");
        out.println("</body></html>");
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 10. hidden-fields
// ─────────────────────────────────────────────
const TOPIC_HIDDEN_FIELDS = {
  id: "hidden-fields",
  title: "Hidden Form Fields",
  courseId: "java-advanced",
  section: "servlets",
  prev: "url-rewriting",
  next: "filters",
  introduction:
    "Hidden form fields are HTML input elements with type='hidden'. They are embedded in HTML forms and submitted " +
    "as regular POST or GET parameters when the form is submitted. They can carry state (like a session token or " +
    "a product ID) from one page to the next without the user seeing or editing the value directly. " +
    "However, hidden fields are not truly hidden from sophisticated users — they can be viewed and modified " +
    "with browser developer tools. This makes them unsuitable for security-sensitive state.",
  realWorldAnalogy: {
    title: "Invisible Ink on a Letter",
    body:
      "A hidden field is like writing a note in 'invisible ink' on a letter. " +
      "The recipient (server) knows how to read it, and the casual reader ignores it. " +
      "But anyone who knows the trick (opening browser dev tools) can easily read and change it. " +
      "It is not secure — it just keeps data out of plain sight for the average user.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "How Hidden Fields Work",
      explanation:
        "A hidden field is rendered by the server in an HTML form. The browser stores its value in the DOM. " +
        "When the form is submitted, the hidden field's name-value pair is included in the request parameters " +
        "just like any visible field. The server reads it with req.getParameter(). " +
        "Unlike cookies or URL rewriting, hidden fields only work when the user submits a form — " +
        "they are not sent with plain navigation links.",
      code:
`<!-- Server renders this HTML with the hidden field baked in -->
<form method="POST" action="/checkout">
    <input type="hidden" name="cartId"  value="CART-7842">
    <input type="hidden" name="userId"  value="1001">
    <input type="text"   name="address" placeholder="Delivery address">
    <button type="submit">Place Order</button>
</form>

<!--
  When submitted, the POST body contains:
  cartId=CART-7842&userId=1001&address=123+Main+St

  The server reads:
  req.getParameter("cartId")  → "CART-7842"
  req.getParameter("userId")  → "1001"
-->`,
    },
    {
      step: 2,
      title: "Reading Hidden Fields in a Servlet",
      explanation:
        "Hidden fields arrive as standard request parameters. " +
        "Use req.getParameter(name) to read them. " +
        "Never trust the value without server-side validation — the user could have changed it with dev tools. " +
        "Always verify that the submitted ID belongs to the currently authenticated user.",
      code:
`@WebServlet("/checkout")
public class CheckoutServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest req,
                          HttpServletResponse res)
            throws IOException {

        // Read hidden field values
        String cartId = req.getParameter("cartId");
        String userId = req.getParameter("userId");

        // NEVER trust hidden fields blindly!
        // Validate that userId matches the authenticated session user
        HttpSession session = req.getSession(false);
        if (session == null ||
            !userId.equals(session.getAttribute("loggedInUserId"))) {
            res.sendError(HttpServletResponse.SC_FORBIDDEN,
                          "Tampered request detected.");
            return;
        }

        // Proceed with checkout using validated cartId
        res.getWriter().println("Order placed for cart: " + cartId);
    }
}`,
    },
    {
      step: 3,
      title: "Comparison of Session Tracking Techniques",
      explanation:
        "All four techniques — Cookies, URL Rewriting, Hidden Fields, HttpSession — have different trade-offs. " +
        "Cookies are the most versatile (work for links and forms). " +
        "URL rewriting works even without cookies but exposes session ID in the URL. " +
        "Hidden fields only work with form submissions and are easily tampered with. " +
        "HttpSession is the highest-level abstraction, server-side secure, but uses cookies/URL rewriting underneath.",
      code:
`/*
 * Session Tracking Technique Comparison:
 *
 * Criteria          | Cookies  | URL Rewrite | Hidden Fld | HttpSession
 * ------------------|----------|-------------|------------|------------
 * Works for links   | Yes      | Yes         | No (forms) | Yes
 * Server storage    | No       | No          | No         | Yes
 * Visible in URL    | No       | Yes         | No         | No
 * Tamper risk       | Medium   | Medium      | High       | Low
 * Works w/o cookies | Depends  | Yes         | Yes        | Fallback
 *
 * Recommendation: Use HttpSession (backed by Secure+HttpOnly cookies).
 */`,
    },
  ],
  keyTakeaways: [
    "Hidden fields are HTML <input type='hidden'> elements submitted with forms as regular parameters.",
    "Read them with req.getParameter(name) — they arrive exactly like visible form fields.",
    "Hidden fields are NOT secure: browser dev tools can view and modify them trivially.",
    "Always validate hidden field values server-side against the authenticated session.",
    "Hidden fields only transmit on form submission — useless for navigation links.",
    "HttpSession backed by HttpOnly+Secure cookies is the recommended session tracking method.",
  ],
  practiceQuestions: [
    mcq(
      "hidden-fields-mcq1",
      "Which statement accurately describes the security of HTML hidden form fields?",
      [
        "Hidden fields are encrypted by the browser before submission.",
        "Hidden fields cannot be modified by users.",
        "Hidden fields are visible in the page source and can be modified with browser developer tools.",
        "Hidden fields are stored server-side and are as secure as HttpSession.",
      ],
      "Hidden fields are visible in the page source and can be modified with browser developer tools.",
      "Hidden fields are part of the HTML DOM. Anyone can open browser developer tools, inspect the form, and change the value of a hidden field before submission. Always validate their values server-side."
    ),
    mcq(
      "hidden-fields-mcq2",
      "Which session-tracking technique works ONLY when the user submits an HTML form (not for plain navigation links)?",
      [
        "Cookies",
        "URL Rewriting",
        "HttpSession",
        "Hidden Form Fields",
      ],
      "Hidden Form Fields",
      "Hidden form fields are embedded in HTML forms and are submitted only when the form is submitted. Cookies and URL rewriting work for all requests (links, forms, AJAX). HttpSession uses cookies or URL rewriting under the hood."
    ),
    coding(
      "hidden-fields-coding1",
      "Write a servlet at '/wizard' that handles GET and POST. On GET, render an HTML form with a hidden field 'step' defaulting to '1' and a text input 'data'. On POST, read both fields and print 'Step: <step>, Data: <data>'.",
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/wizard")
public class WizardServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        // TODO: render form with hidden step=1 and text input data
    }

    @Override
    protected void doPost(HttpServletRequest req,
                          HttpServletResponse res)
            throws IOException {
        // TODO: read step and data, print result
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebServlet;
import java.io.*;

@WebServlet("/wizard")
public class WizardServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
            throws IOException {
        res.setContentType("text/html;charset=UTF-8");
        PrintWriter out = res.getWriter();
        out.println("<!DOCTYPE html><html><body>");
        out.println("<form method='POST' action='/wizard'>");
        out.println("  <input type='hidden' name='step' value='1'>");
        out.println("  <input type='text'   name='data' placeholder='Enter data'>");
        out.println("  <button type='submit'>Submit</button>");
        out.println("</form></body></html>");
    }

    @Override
    protected void doPost(HttpServletRequest req,
                          HttpServletResponse res)
            throws IOException {
        String step = req.getParameter("step");
        String data = req.getParameter("data");
        res.setContentType("text/plain;charset=UTF-8");
        res.getWriter().println("Step: " + step + ", Data: " + data);
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 11. filters
// ─────────────────────────────────────────────
const TOPIC_FILTERS = {
  id: "filters",
  title: "Filters",
  courseId: "java-advanced",
  section: "servlets",
  prev: "hidden-fields",
  next: "listeners",
  introduction:
    "A Filter is a reusable component that intercepts HTTP requests and responses before they reach a servlet " +
    "or after the servlet has finished processing. Filters implement the Filter interface (init, doFilter, destroy) " +
    "and can inspect, modify, or block requests. Multiple filters form a filter chain; each filter must call " +
    "chain.doFilter() to pass the request to the next filter or servlet. " +
    "Common use cases include logging, authentication, compression, CORS headers, and input sanitisation.",
  realWorldAnalogy: {
    title: "Airport Security Lanes",
    body:
      "Every passenger (HTTP request) passes through a series of security checkpoints (filters) before boarding the plane (reaching the servlet). " +
      "Checkpoint 1 checks the ticket (authentication filter). " +
      "Checkpoint 2 scans the bag (input validation filter). " +
      "Checkpoint 3 logs the passenger's details (logging filter). " +
      "Only if all checkpoints pass does the passenger reach the gate (servlet). " +
      "On the way back (response), the same checkpoints can add stamps or wrappers.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Filter Interface and doFilter()",
      explanation:
        "Implement jakarta.servlet.Filter and override three methods: " +
        "init(FilterConfig) — called once when filter is loaded, " +
        "doFilter(request, response, chain) — called for every matching request, " +
        "destroy() — called once when filter is unloaded. " +
        "Inside doFilter(), call chain.doFilter(request, response) to continue the chain. " +
        "Code before this call runs on the request; code after runs on the response.",
      code:
`import jakarta.servlet.*;
import jakarta.servlet.annotation.WebFilter;
import java.io.*;

@WebFilter("/*")    // apply to ALL requests
public class LoggingFilter implements Filter {

    @Override
    public void init(FilterConfig config) {
        System.out.println("LoggingFilter initialised");
    }

    @Override
    public void doFilter(ServletRequest request,
                         ServletResponse response,
                         FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;

        // Pre-processing (before servlet)
        long start = System.currentTimeMillis();
        System.out.println("→ " + req.getMethod() + " " +
                           req.getRequestURI());

        chain.doFilter(request, response);  // pass to next filter/servlet

        // Post-processing (after servlet)
        long elapsed = System.currentTimeMillis() - start;
        System.out.println("← " + req.getRequestURI() +
                           " (" + elapsed + " ms)");
    }

    @Override
    public void destroy() {
        System.out.println("LoggingFilter destroyed");
    }
}`,
    },
    {
      step: 2,
      title: "Authentication Filter",
      explanation:
        "A common filter use case is authentication: check whether the user has a valid session before " +
        "allowing them to reach protected servlets. If not authenticated, redirect to the login page and " +
        "do NOT call chain.doFilter() — this blocks the request from reaching the servlet.",
      code:
`@WebFilter("/secure/*")   // only applies to /secure/** URLs
public class AuthFilter implements Filter {

    @Override
    public void doFilter(ServletRequest req, ServletResponse res,
                         FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest  httpReq = (HttpServletRequest)  req;
        HttpServletResponse httpRes = (HttpServletResponse) res;

        HttpSession session = httpReq.getSession(false);
        boolean loggedIn = (session != null &&
                            session.getAttribute("loggedInUser") != null);

        if (loggedIn) {
            chain.doFilter(req, res);  // allow through
        } else {
            httpRes.sendRedirect(
                httpReq.getContextPath() + "/login");
            // NOT calling chain.doFilter() blocks the request
        }
    }
}`,
    },
    {
      step: 3,
      title: "Filter Chain Order and Common Use Cases",
      explanation:
        "When multiple filters match a URL, they form a chain. " +
        "Execution order is defined by the order of <filter-mapping> elements in web.xml, " +
        "or alphabetically by class name for annotation-based filters (use web.xml ordering for precise control). " +
        "Common filter use cases: request/response logging, authentication/authorisation, " +
        "gzip compression, CORS header injection, XSS/input sanitisation, charset enforcement.",
      code:
`// CORS headers filter — adds headers to every response
@WebFilter("/*")
public class CorsFilter implements Filter {

    @Override
    public void doFilter(ServletRequest req, ServletResponse res,
                         FilterChain chain)
            throws IOException, ServletException {

        HttpServletResponse httpRes = (HttpServletResponse) res;
        httpRes.setHeader("Access-Control-Allow-Origin",  "*");
        httpRes.setHeader("Access-Control-Allow-Methods",
                          "GET, POST, PUT, DELETE, OPTIONS");
        httpRes.setHeader("Access-Control-Allow-Headers",
                          "Content-Type, Authorization");

        chain.doFilter(req, res);
    }
}

/*
 * Filter vs Servlet vs Listener:
 *  Filter   — intercepts requests/responses, can modify or block them
 *  Servlet  — processes a specific request and generates a response
 *  Listener — reacts to lifecycle events (context, session, request)
 *
 * Filter chain order (web.xml overrides annotation order):
 *  Filter1.doFilter → Filter2.doFilter → ... → Servlet.service
 *  (returns through chain in reverse for post-processing)
 */`,
    },
  ],
  keyTakeaways: [
    "Filters implement jakarta.servlet.Filter: init(), doFilter(), destroy().",
    "Call chain.doFilter() to pass the request to the next filter/servlet; omitting it blocks the request.",
    "Code before chain.doFilter() runs on the request; code after runs on the response.",
    "Use @WebFilter(urlPattern) or web.xml <filter-mapping> to apply filters to URL patterns.",
    "Use web.xml to control filter chain order precisely; annotation order is non-deterministic across containers.",
    "Common uses: logging, authentication, CORS headers, compression, charset enforcement, input sanitisation.",
  ],
  practiceQuestions: [
    mcq(
      "filters-mcq1",
      "In a Filter's doFilter() method, what happens if you do NOT call chain.doFilter()?",
      [
        "The servlet is called anyway by the container.",
        "The request is blocked and the servlet never receives it.",
        "An exception is thrown by the container.",
        "The filter is re-invoked with the same request.",
      ],
      "The request is blocked and the servlet never receives it.",
      "chain.doFilter() passes the request to the next component in the chain (another filter or the target servlet). If you skip it, the processing stops at your filter and the servlet is never invoked. This is how authentication filters deny access."
    ),
    mcq(
      "filters-mcq2",
      "Where should you place code that needs to run AFTER the servlet has processed the request (e.g., measuring response time)?",
      [
        "Before the chain.doFilter() call in doFilter().",
        "In the filter's init() method.",
        "After the chain.doFilter() call in doFilter().",
        "In the filter's destroy() method.",
      ],
      "After the chain.doFilter() call in doFilter().",
      "chain.doFilter() blocks until the servlet (and all subsequent filters) have completed. Code placed after this call executes on the way back — after the response has been built. This is the correct place for timing, response modification, or cleanup."
    ),
    coding(
      "filters-coding1",
      "Write a filter mapped to '/*' that: (1) logs the incoming request method and URI before the servlet runs, (2) sets the response header 'X-Response-Time' to the elapsed milliseconds after the servlet returns.",
      `import jakarta.servlet.*;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.*;
import java.io.*;

@WebFilter("/*")
public class TimingFilter implements Filter {

    @Override
    public void doFilter(ServletRequest req, ServletResponse res,
                         FilterChain chain)
            throws IOException, ServletException {
        // TODO: log request, measure time, set response header
    }
}`,
      `import jakarta.servlet.*;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.*;
import java.io.*;

@WebFilter("/*")
public class TimingFilter implements Filter {

    @Override
    public void doFilter(ServletRequest req, ServletResponse res,
                         FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest  httpReq = (HttpServletRequest)  req;
        HttpServletResponse httpRes = (HttpServletResponse) res;

        System.out.println("→ " + httpReq.getMethod() +
                           " " + httpReq.getRequestURI());
        long start = System.currentTimeMillis();

        chain.doFilter(req, res);

        long elapsed = System.currentTimeMillis() - start;
        httpRes.setHeader("X-Response-Time", elapsed + "ms");
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// 12. listeners
// ─────────────────────────────────────────────
const TOPIC_LISTENERS = {
  id: "listeners",
  title: "Listeners",
  courseId: "java-advanced",
  section: "servlets",
  prev: "filters",
  next: "jsp-lifecycle",
  introduction:
    "Listeners are event-driven components that respond to lifecycle events in a servlet web application. " +
    "Unlike filters (which are in the request/response path), listeners are triggered by changes in state: " +
    "the web application starting or stopping, a session being created or destroyed, an attribute being added to a context. " +
    "Listeners implement one or more listener interfaces and are registered with @WebListener or in web.xml. " +
    "They are ideal for cross-cutting concerns like database pool initialisation, audit logging, and active session counting.",
  realWorldAnalogy: {
    title: "Office Building Events",
    body:
      "Listeners are like the building management system of an office. " +
      "When the building opens in the morning (context initialised), the heating turns on (DB pool created). " +
      "When a new employee swipes their card to enter (session created), reception logs their arrival time. " +
      "When the building closes at night (context destroyed), all utilities are shut down (resources released). " +
      "The building management system reacts to events without being 'on the path' of every individual action.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Listener Interface Types",
      explanation:
        "The Servlet API defines several listener interfaces grouped by the object they observe: " +
        "ServletContext listeners (application lifecycle and attributes), " +
        "HttpSession listeners (session lifecycle and attributes), " +
        "ServletRequest listeners (request lifecycle and attributes). " +
        "Each listener has event-specific methods that the container calls automatically.",
      code:
`/*
 * Listener Interface Summary:
 *
 * ServletContext level (application scope):
 *  - ServletContextListener
 *      contextInitialized(ServletContextEvent)  — app starts
 *      contextDestroyed(ServletContextEvent)    — app stops
 *  - ServletContextAttributeListener
 *      attributeAdded / attributeReplaced / attributeRemoved
 *
 * HttpSession level (user session scope):
 *  - HttpSessionListener
 *      sessionCreated(HttpSessionEvent)         — new session
 *      sessionDestroyed(HttpSessionEvent)       — session expires/invalidate
 *  - HttpSessionAttributeListener
 *      attributeAdded / attributeReplaced / attributeRemoved
 *  - HttpSessionBindingListener  (object notified when bound/unbound)
 *  - HttpSessionActivationListener (serialisation across JVM nodes)
 *
 * ServletRequest level (per-request scope):
 *  - ServletRequestListener
 *      requestInitialized(ServletRequestEvent)  — request arrives
 *      requestDestroyed(ServletRequestEvent)    — request completes
 *  - ServletRequestAttributeListener
 *      attributeAdded / attributeReplaced / attributeRemoved
 */`,
    },
    {
      step: 2,
      title: "ServletContextListener — Application Startup / Shutdown",
      explanation:
        "ServletContextListener is the most commonly used listener. " +
        "contextInitialized() fires when the web application starts — before any servlet or filter is initialised. " +
        "contextDestroyed() fires when the application is shut down or undeployed — after all servlets and filters are destroyed. " +
        "This is the ideal place to create and destroy shared resources like database connection pools.",
      code:
`import jakarta.servlet.*;
import jakarta.servlet.annotation.WebListener;

@WebListener
public class DatabaseInitListener implements ServletContextListener {

    @Override
    public void contextInitialized(ServletContextEvent sce) {
        ServletContext ctx = sce.getServletContext();
        String url  = ctx.getInitParameter("dbUrl");
        String user = ctx.getInitParameter("dbUser");
        String pass = ctx.getInitParameter("dbPass");

        // Create connection pool and store in application scope
        HikariDataSource pool = buildPool(url, user, pass);
        ctx.setAttribute("dbPool", pool);

        ctx.log("Application started. DB pool ready (" +
                pool.getMaximumPoolSize() + " connections)");
    }

    @Override
    public void contextDestroyed(ServletContextEvent sce) {
        HikariDataSource pool = (HikariDataSource)
                sce.getServletContext().getAttribute("dbPool");
        if (pool != null) pool.close();
        sce.getServletContext().log("Application stopped. DB pool closed.");
    }

    private HikariDataSource buildPool(String url,
                                       String user, String pass) {
        HikariConfig cfg = new HikariConfig();
        cfg.setJdbcUrl(url); cfg.setUsername(user); cfg.setPassword(pass);
        return new HikariDataSource(cfg);
    }
}`,
    },
    {
      step: 3,
      title: "HttpSessionListener — Active Session Counting",
      explanation:
        "HttpSessionListener tracks session creation and destruction. " +
        "A classic use case is counting the number of currently active sessions (concurrent users). " +
        "The count is stored in the ServletContext so any servlet can read it. " +
        "Use an AtomicInteger to handle concurrent increments/decrements safely.",
      code:
`import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebListener;
import jakarta.servlet.*;
import java.util.concurrent.atomic.AtomicInteger;

@WebListener
public class ActiveSessionListener implements HttpSessionListener {

    private static final String COUNT_KEY = "activeSessionCount";

    @Override
    public void sessionCreated(HttpSessionEvent se) {
        ServletContext ctx = se.getSession().getServletContext();
        AtomicInteger count = getCounter(ctx);
        int current = count.incrementAndGet();
        ctx.log("Session created. Active sessions: " + current);
    }

    @Override
    public void sessionDestroyed(HttpSessionEvent se) {
        ServletContext ctx = se.getSession().getServletContext();
        AtomicInteger count = getCounter(ctx);
        int current = count.decrementAndGet();
        ctx.log("Session destroyed. Active sessions: " + current);
    }

    private AtomicInteger getCounter(ServletContext ctx) {
        AtomicInteger c = (AtomicInteger) ctx.getAttribute(COUNT_KEY);
        if (c == null) {
            c = new AtomicInteger(0);
            ctx.setAttribute(COUNT_KEY, c);
        }
        return c;
    }
}

/*
 * Filter vs Servlet vs Listener:
 *  Filter   — in the request/response processing path
 *             Intercepts every request matching a URL pattern
 *             Can modify or block requests/responses
 *  Servlet  — processes a specific request, generates a response
 *  Listener — outside the request path; event-driven
 *             Reacts to lifecycle events (context, session, request)
 */`,
    },
  ],
  keyTakeaways: [
    "Listeners are event-driven; they react to lifecycle events rather than intercepting requests.",
    "ServletContextListener: contextInitialized (app start) / contextDestroyed (app stop) — best for resource init/cleanup.",
    "HttpSessionListener: sessionCreated / sessionDestroyed — useful for auditing and active session counting.",
    "Register with @WebListener (Servlet 3.0+) or web.xml <listener>.",
    "Multiple listener types can be combined in one class by implementing multiple interfaces.",
    "Listeners differ from filters: filters are in the request path; listeners respond to state-change events.",
  ],
  practiceQuestions: [
    mcq(
      "listeners-mcq1",
      "Which listener interface method is the best place to initialise a database connection pool that all servlets will share?",
      [
        "HttpSessionListener.sessionCreated()",
        "ServletContextListener.contextInitialized()",
        "ServletRequestListener.requestInitialized()",
        "HttpSessionAttributeListener.attributeAdded()",
      ],
      "ServletContextListener.contextInitialized()",
      "contextInitialized() is called once when the web application starts, before any servlet or filter is initialised. It has access to the ServletContext where the pool can be stored as an application-scoped attribute. This ensures the pool is ready before the first request arrives."
    ),
    mcq(
      "listeners-mcq2",
      "What is the key difference between a Filter and a Listener in the Servlet API?",
      [
        "Filters handle only GET requests; listeners handle all HTTP methods.",
        "Filters are in the request/response processing path and can modify or block requests; listeners respond to lifecycle events and are outside the request path.",
        "Listeners can only be registered in web.xml; filters use annotations.",
        "Filters run after the servlet; listeners run before the servlet.",
      ],
      "Filters are in the request/response processing path and can modify or block requests; listeners respond to lifecycle events and are outside the request path.",
      "A filter is invoked for every matching request and can intercept, modify, or block the request/response. A listener is event-driven — it reacts to lifecycle events like session creation or application startup, and it does not process request content."
    ),
    coding(
      "listeners-coding1",
      "Write an HttpSessionListener that tracks the total number of sessions ever created (not just active ones). Store the count in the ServletContext under key 'totalSessionsCreated' using an AtomicLong. Also print a log message each time a session is created or destroyed.",
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebListener;
import jakarta.servlet.*;
import java.util.concurrent.atomic.AtomicLong;

@WebListener
public class SessionAuditListener implements HttpSessionListener {

    @Override
    public void sessionCreated(HttpSessionEvent se) {
        // TODO: increment total count in context, log message
    }

    @Override
    public void sessionDestroyed(HttpSessionEvent se) {
        // TODO: log session destroyed message
    }
}`,
      `import jakarta.servlet.http.*;
import jakarta.servlet.annotation.WebListener;
import jakarta.servlet.*;
import java.util.concurrent.atomic.AtomicLong;

@WebListener
public class SessionAuditListener implements HttpSessionListener {

    private static final String KEY = "totalSessionsCreated";

    @Override
    public void sessionCreated(HttpSessionEvent se) {
        ServletContext ctx = se.getSession().getServletContext();
        AtomicLong total = (AtomicLong) ctx.getAttribute(KEY);
        if (total == null) {
            total = new AtomicLong(0);
            ctx.setAttribute(KEY, total);
        }
        long count = total.incrementAndGet();
        ctx.log("Session created: " + se.getSession().getId() +
                " | Total ever: " + count);
    }

    @Override
    public void sessionDestroyed(HttpSessionEvent se) {
        ServletContext ctx = se.getSession().getServletContext();
        ctx.log("Session destroyed: " + se.getSession().getId());
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const ADV_JAVA_PART2 = {
  "java-advanced::servlets::servlet-intro":      TOPIC_SERVLET_INTRO,
  "java-advanced::servlets::servlet-lifecycle":  TOPIC_SERVLET_LIFECYCLE,
  "java-advanced::servlets::generic-servlet":    TOPIC_GENERIC_SERVLET,
  "java-advanced::servlets::http-servlet":       TOPIC_HTTP_SERVLET,
  "java-advanced::servlets::servlet-config":     TOPIC_SERVLET_CONFIG,
  "java-advanced::servlets::request-response":   TOPIC_REQUEST_RESPONSE,
  "java-advanced::servlets::servlet-session":    TOPIC_SERVLET_SESSION,
  "java-advanced::servlets::servlet-cookies":    TOPIC_SERVLET_COOKIES,
  "java-advanced::servlets::url-rewriting":      TOPIC_URL_REWRITING,
  "java-advanced::servlets::hidden-fields":      TOPIC_HIDDEN_FIELDS,
  "java-advanced::servlets::filters":            TOPIC_FILTERS,
  "java-advanced::servlets::listeners":          TOPIC_LISTENERS,
};
