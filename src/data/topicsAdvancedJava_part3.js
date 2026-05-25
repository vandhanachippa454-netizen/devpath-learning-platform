// topicsAdvancedJava_part3.js — Advanced Java: JSP, Session Management, MVC
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// 1. JSP Lifecycle
// ─────────────────────────────────────────────
const TOPIC_JSP_LIFECYCLE = {
  id: "jsp-lifecycle",
  title: "JSP Lifecycle",
  courseId: "java-advanced",
  section: "jsp",
  prev: "listeners",
  next: "jsp-directives",

  introduction:
    "A JSP (JavaServer Page) is ultimately compiled into a Servlet by the web container — this translation happens automatically on the first request, after which the generated servlet is reused for subsequent requests. " +
    "Understanding the six lifecycle phases helps you diagnose performance issues (first-request latency from compilation) and know which methods to override for initialization and cleanup. " +
    "The generated servlet class lives in Tomcat's work directory (e.g., work/Catalina/localhost/appName/), and you can inspect it to understand exactly what your JSP produces. " +
    "JSP is best suited for presentation (HTML-centric output), while Servlets handle controller logic — this separation is the foundation of MVC in Java web apps.",

  realWorldAnalogy: {
    title: "Template to Print Job",
    body:
      "Think of a JSP file as a document template in a print shop. The first time a customer requests a print job from that template, the shop must first set up the press (translate JSP to Servlet, compile it, load it) — this takes extra time. " +
      "Every subsequent customer gets their print job instantly because the press is already set up and running. " +
      "If the template changes (JSP file modified), the shop notices and resets the press (re-translation and recompilation). " +
      "The lifecycle phases — Translation, Compilation, Loading, Instantiation, Initialization, Execution, Destroy — map directly to this setup-then-serve model."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Translation and Compilation (Phases 1–2)",
      explanation:
        "On the first request (or after a JSP modification), the container's JSP engine translates the .jsp file into a Java servlet source file, then compiles it into a .class file. " +
        "The generated class extends HttpJspBase (which extends HttpServlet) and implements the JspPage interface. " +
        "You can pre-compile JSPs at deployment time using the jspc tool to eliminate first-request latency in production.",
      code:
`// Tomcat translates hello.jsp into a class like:
// work/Catalina/localhost/myApp/org/apache/jsp/hello_jsp.java

public final class hello_jsp extends org.apache.jasper.runtime.HttpJspBase {

    // JSP declarations (<%! %>) become class-level members here

    public void _jspService(HttpServletRequest request,
                            HttpServletResponse response)
            throws IOException, ServletException {
        // All scriptlets, expressions, and static HTML go here
        JspWriter out = pageContext.getOut();
        out.write("<html><body>");
        out.write("Hello, World!");
        out.write("</body></html>");
    }
}`
    },
    {
      step: 2,
      title: "Loading, Instantiation, and Initialization (Phases 3–5)",
      explanation:
        "After compilation, the ClassLoader loads the generated .class file, the container instantiates it (one instance per JVM by default), and calls _jspInit() — which maps to the Servlet's init() method. " +
        "Override _jspInit() to perform one-time setup such as loading configuration or acquiring resources. " +
        "Because a single instance serves concurrent requests, instance variables in JSPs are shared and NOT thread-safe — avoid them.",
      code:
`// In your JSP, you can define _jspInit() and _jspDestroy()
// using JSP declarations (<%! ... %>):

<%!
    private java.sql.Connection conn;

    @Override
    public void jspInit() {
        // Called once after instantiation — one-time setup
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            conn = java.sql.DriverManager.getConnection(
                "jdbc:mysql://localhost/mydb", "user", "pass");
            System.out.println("JSP initialized: DB connection established.");
        } catch (Exception e) {
            System.err.println("Init failed: " + e.getMessage());
        }
    }

    @Override
    public void jspDestroy() {
        // Called once before the JSP is taken out of service
        try { if (conn != null) conn.close(); } catch (Exception ignored) {}
        System.out.println("JSP destroyed: DB connection closed.");
    }
%>`
    },
    {
      step: 3,
      title: "Execution and Destroy (Phases 6–7): _jspService vs Servlets",
      explanation:
        "For every HTTP request, the container calls _jspService(request, response), which contains all the JSP's HTML, scriptlets, and expressions. " +
        "Unlike a Servlet's service() method, _jspService() cannot be overridden in the JSP — it is generated by the container. " +
        "When the container shuts down or the JSP is reloaded, _jspDestroy() is called for cleanup. " +
        "Key difference: JSP is HTML-centric (presentation), Servlet is Java-centric (controller logic). The generated servlet sits in Tomcat's work directory and is deleted on undeploy.",
      code:
`// JSP vs Servlet comparison

// SERVLET (Controller — Java-centric)
@WebServlet("/login")
public class LoginServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        String user = req.getParameter("username");
        // business logic, then forward to JSP view
        req.setAttribute("user", user);
        req.getRequestDispatcher("/WEB-INF/views/welcome.jsp")
           .forward(req, res);
    }
}

// JSP (View — HTML-centric, in WEB-INF/views/welcome.jsp)
// <%@ page contentType="text/html; charset=UTF-8" %>
// <html><body>
//   <h1>Welcome, \${user}!</h1>  <!-- EL reads request attribute -->
// </body></html>

// Tomcat work dir location (inspect generated servlet):
// $CATALINA_HOME/work/Catalina/localhost/<appName>/org/apache/jsp/`
    }
  ],

  keyTakeaways: [
    "JSP translation to Servlet happens on the first request or after a file change — pre-compile in production to avoid latency.",
    "The 6 phases are: Translation → Compilation → Loading → Instantiation → Initialization (_jspInit) → Execution (_jspService) → Destroy (_jspDestroy).",
    "_jspService() is generated by the container and cannot be overridden; use _jspInit()/_jspDestroy() for setup/teardown.",
    "A single JSP instance serves concurrent requests — avoid instance variables (not thread-safe).",
    "JSPs are best for presentation (HTML-heavy); Servlets are best for controller logic.",
    "Generated servlet source is in Tomcat's work directory — inspect it to understand what your JSP compiles to."
  ],

  practiceQuestions: [
    mcq(
      "jsp-lc-q1",
      "Which method in the generated JSP servlet is called for EVERY HTTP request?",
      ["jspInit()", "_jspDestroy()", "_jspService()", "service()"],
      "_jspService()",
      "_jspService(HttpServletRequest, HttpServletResponse) is generated by the container and called for each request. jspInit() is called once at initialization, and _jspDestroy() once at shutdown."
    ),
    mcq(
      "jsp-lc-q2",
      "When does JSP translation (JSP → Servlet) occur in a standard deployment?",
      [
        "Every time a request is received",
        "Only at application startup during deployment",
        "On the first request or when the JSP file is modified",
        "Once per JVM lifetime regardless of changes"
      ],
      "On the first request or when the JSP file is modified",
      "The container translates and compiles a JSP on the first request to it, and again whenever the JSP source file is modified. Subsequent requests reuse the compiled servlet."
    ),
    coding(
      "jsp-lc-c1",
      "Write a JSP snippet that uses a JSP declaration to define a static counter tracking how many times the page has been requested. Display the counter value using a JSP expression. Include jspInit() that prints 'Counter JSP initialized' and jspDestroy() that prints 'Counter JSP destroyed'.",
`<%-- counter.jsp --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%!
    // TODO: declare a static int requestCount = 0

    // TODO: override jspInit() — print "Counter JSP initialized"

    // TODO: override jspDestroy() — print "Counter JSP destroyed"
%>
<%
    // TODO: increment requestCount (synchronized or atomic)
%>
<html><body>
  <p>This page has been requested: <!-- TODO: expression --> times.</p>
</body></html>`,
`<%-- counter.jsp --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%!
    private static int requestCount = 0;

    @Override
    public void jspInit() {
        System.out.println("Counter JSP initialized");
    }

    @Override
    public void jspDestroy() {
        System.out.println("Counter JSP destroyed");
    }
%>
<%
    synchronized (getClass()) { requestCount++; }
%>
<html><body>
  <p>This page has been requested: <%= requestCount %> times.</p>
</body></html>`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. JSP Directives
// ─────────────────────────────────────────────
const TOPIC_JSP_DIRECTIVES = {
  id: "jsp-directives",
  title: "JSP Directives",
  courseId: "java-advanced",
  section: "jsp",
  prev: "jsp-lifecycle",
  next: "jsp-scripting",

  introduction:
    "JSP directives provide global instructions to the JSP container that affect the entire page — they are processed at translation time, not at request time. " +
    "There are three directive types: <%@ page %> controls page-level settings (content type, imports, error handling), <%@ include %> statically includes another file's content at translation time, and <%@ taglib %> registers a tag library for use in the page. " +
    "Mastering directives is essential because they control crucial behaviors like session participation, buffering, thread safety, and error page routing. " +
    "Understanding the difference between static include (<%@ include %>) and dynamic include (<jsp:include>) is a common interview topic.",

  realWorldAnalogy: {
    title: "Document Header Settings",
    body:
      "Directives are like the settings section at the top of a word processor document — they control the whole document's behavior (paper size, margins, language) without appearing in the printed output. " +
      "The <%@ page %> directive sets the 'document properties' for the JSP. " +
      "The <%@ include %> directive is like 'Insert > File Contents' at editing time — the other file's text is pasted in before the document is finalized. " +
      "The <%@ taglib %> directive is like installing a font or plug-in that enables new formatting options (custom tags) throughout the document."
  },

  conceptSteps: [
    {
      step: 1,
      title: "The page Directive — Controlling Page Behavior",
      explanation:
        "The <%@ page %> directive has many attributes: language (always 'java'), contentType (MIME type + charset), import (Java imports, comma-separated), session (true/false — whether page participates in HttpSession), " +
        "errorPage (URL to forward to on uncaught exception), isErrorPage (true on the error page to access the exception object), buffer (size or none), autoFlush (flush when buffer full), " +
        "isThreadSafe (deprecated — sets implements SingleThreadModel), and extends (rarely used — specify superclass).",
      code:
`<%-- Full page directive example --%>
<%@ page language="java"
         contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8"
         import="java.util.List, java.util.ArrayList, java.time.LocalDate"
         session="true"
         errorPage="/WEB-INF/views/error.jsp"
         buffer="8kb"
         autoFlush="true" %>

<%-- On the error page itself: --%>
<%@ page isErrorPage="true"
         contentType="text/html; charset=UTF-8" %>
<html><body>
  <h2>Error occurred:</h2>
  <p><%= exception.getMessage() %></p>  <%-- 'exception' implicit obj --%>
</body></html>`
    },
    {
      step: 2,
      title: "The include Directive — Static Include at Translation Time",
      explanation:
        "<%@ include file='relativePath' %> copies the content of the specified file into the current JSP at translation time — they are merged into a single servlet. " +
        "Because the include happens at translation, changes to the included file require the parent JSP to be retranslated. " +
        "This is faster at runtime (no extra I/O) but less flexible. " +
        "Compare with <jsp:include page='...' />, which performs a dynamic include at request time (the included resource is called as a separate request, so changes are reflected immediately).",
      code:
`<%-- Static include (translation time) — parent.jsp --%>
<%@ include file="/WEB-INF/includes/header.html" %>
<%-- Content of header.html is merged into this JSP before compilation --%>
<main>
  <p>Main content here.</p>
</main>
<%@ include file="/WEB-INF/includes/footer.html" %>

<%-- Dynamic include (request time) — alternative --%>
<%-- <jsp:include page="/WEB-INF/includes/header.jsp" flush="true" /> --%>
<%-- The included JSP is executed as a separate call each request --%>

<%--
  KEY DIFFERENCE:
  <%@ include %> → merged at translation time → one compiled class
  <jsp:include> → called at request time    → separate request/response cycle
--%>`
    },
    {
      step: 3,
      title: "The taglib Directive — Registering Tag Libraries",
      explanation:
        "<%@ taglib prefix='c' uri='http://java.sun.com/jsp/jstl/core' %> registers a tag library and assigns it a prefix used in the page. " +
        "The URI identifies the tag library (resolved via tld file in WEB-INF or the JAR's META-INF). " +
        "Common JSTL URIs: core (c:), format (fmt:), functions (fn:), sql (sql:), xml (x:). " +
        "For custom tag libraries you create, the URI is defined in your .tld file.",
      code:
`<%-- Register JSTL Core and Format libraries --%>
<%@ taglib prefix="c"   uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn"  uri="http://java.sun.com/jsp/jstl/functions" %>

<%-- Register a custom tag library (prefix maps to your .tld) --%>
<%@ taglib prefix="mylib" uri="http://mycompany.com/tags" %>

<%@ page contentType="text/html; charset=UTF-8" %>
<html><body>
  <%-- Use JSTL core tags after registering with <%@ taglib %> --%>
  <c:forEach var="item" items="\${productList}">
    <p>\${item.name} — <fmt:formatNumber value="\${item.price}" type="currency"/></p>
  </c:forEach>

  <%-- Use fn: functions --%>
  <p>Total items: \${fn:length(productList)}</p>

  <%-- Use custom tag --%>
  <mylib:greeting name="\${user.name}" />
</body></html>`
    }
  ],

  keyTakeaways: [
    "Directives (<%@ %>) are processed at translation time — they control the whole page, not individual requests.",
    "<%@ page %> key attributes: contentType, import, session, errorPage, isErrorPage, buffer.",
    "<%@ include file='...' %> is static (translation-time merge); <jsp:include page='...' /> is dynamic (request-time call).",
    "<%@ taglib prefix='c' uri='...' %> must be declared before using any tag from that library.",
    "session='false' on a page directive prevents the container from creating/accessing an HttpSession for that page — useful for public pages to save resources.",
    "isErrorPage='true' enables the implicit 'exception' object (Throwable) on error pages."
  ],

  practiceQuestions: [
    mcq(
      "jsp-dir-q1",
      "What is the key difference between <%@ include file='header.html' %> and <jsp:include page='header.jsp' />?",
      [
        "<%@ include %> works only with HTML files; <jsp:include> works only with JSP files",
        "<%@ include %> merges content at translation time; <jsp:include> calls the resource at request time",
        "<%@ include %> is dynamic; <jsp:include> is static",
        "There is no difference — both compile to identical bytecode"
      ],
      "<%@ include %> merges content at translation time; <jsp:include> calls the resource at request time",
      "<%@ include file='...'%> is a static include — the file's content is copied into the JSP before it is compiled into a servlet. <jsp:include page='...'/> is dynamic — it dispatches to the included resource on every request, so changes to the included file are reflected immediately without recompiling the parent JSP."
    ),
    mcq(
      "jsp-dir-q2",
      "Which <%@ page %> attribute must be set to 'true' on an error-handling JSP so that the implicit 'exception' object is available?",
      ["errorPage", "isError", "isErrorPage", "exceptionHandler"],
      "isErrorPage",
      "Setting isErrorPage='true' on a JSP makes the container expose the implicit 'exception' object (the Throwable that caused the error). On other pages, errorPage='/error.jsp' directs uncaught exceptions to that error page."
    ),
    coding(
      "jsp-dir-c1",
      "Write a JSP page (products.jsp) that: (1) sets contentType to text/html UTF-8, (2) imports java.util.List, (3) does NOT create a session (session=false), (4) registers JSTL core with prefix 'c', (5) uses c:forEach to iterate over a request attribute 'products' (a List<String>) and display each in a <li>.",
`<%-- products.jsp --%>
<%-- TODO: page directive with contentType, import, session=false --%>
<%-- TODO: taglib directive for JSTL core --%>
<!DOCTYPE html>
<html><body>
  <ul>
    <%-- TODO: c:forEach to iterate \${products} --%>
  </ul>
</body></html>`,
`<%-- products.jsp --%>
<%@ page contentType="text/html; charset=UTF-8"
         import="java.util.List"
         session="false" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html><body>
  <ul>
    <c:forEach var="product" items="\${products}">
      <li>\${product}</li>
    </c:forEach>
  </ul>
</body></html>`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. JSP Scripting Elements
// ─────────────────────────────────────────────
const TOPIC_JSP_SCRIPTING = {
  id: "jsp-scripting",
  title: "JSP Scripting Elements",
  courseId: "java-advanced",
  section: "jsp",
  prev: "jsp-directives",
  next: "jsp-implicit",

  introduction:
    "JSP scripting elements allow you to embed Java code directly in a JSP page. There are three types: scriptlets (<% %>), declarations (<%! %>), and expressions (<%= %>). " +
    "Scriptlets place code inside _jspService(), declarations place fields/methods at the class level, and expressions output a value (equivalent to out.print()). " +
    "While scripting elements are part of the JSP specification and widely used in legacy code, they are strongly discouraged in modern development because they mix presentation and business logic, making pages hard to test, maintain, and read. " +
    "EL (Expression Language) combined with JSTL is the preferred replacement.",

  realWorldAnalogy: {
    title: "Handwritten Notes vs Printed Template",
    body:
      "Imagine a printed form (HTML) where you can scribble Java code directly in the margins (scriptlets). It works, but the form becomes messy and hard to read — the printed content and handwritten notes are tangled together. " +
      "Declarations are like writing notes in a separate 'appendix' that applies to the whole document (class level). " +
      "Expressions are like highlighting a value and writing 'print this here'. " +
      "EL + JSTL is like using properly designed form fields that automatically pull in the right data cleanly — no messy inline code."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Scriptlet <% %> — Code in _jspService()",
      explanation:
        "A scriptlet contains arbitrary Java statements that are placed inside the generated _jspService() method. " +
        "Variables declared in a scriptlet are local to _jspService() (re-created each request). " +
        "You can split a scriptlet around HTML, but this is error-prone and unreadable. " +
        "Scriptlets can access all 9 implicit objects (request, response, out, session, etc.).",
      code:
`<%-- Scriptlet example (legacy — prefer JSTL/EL) --%>
<%@ page import="java.util.List, java.util.Arrays" %>
<%
    // These statements go inside _jspService()
    String username = (String) request.getAttribute("username");
    List<String> roles = Arrays.asList("ADMIN", "USER");
    boolean isAdmin = roles.contains("ADMIN");

    if (isAdmin) {
%>
    <p>Welcome, Admin <%= username %>!</p>
<%
    } else {
%>
    <p>Welcome, <%= username %>!</p>
<%
    }
    // Equivalent modern approach (preferred):
    // <c:if test="\${isAdmin}">...</c:if>  with JSTL
%>`
    },
    {
      step: 2,
      title: "Declaration <%! %> — Class-Level Members",
      explanation:
        "A declaration places its content at the class level of the generated servlet — outside of _jspService(). " +
        "Use declarations to define instance/static fields and helper methods. " +
        "WARNING: instance fields declared this way are shared across concurrent requests (not thread-safe). " +
        "Prefer static fields (for constants) or local variables inside scriptlets. " +
        "Method declarations are acceptable for utility methods used in the page.",
      code:
`<%!
    // Declaration — becomes a CLASS-LEVEL member of the generated servlet

    // Static constant — safe, shared across requests
    private static final String APP_VERSION = "2.1.0";

    // Instance field — UNSAFE for concurrent requests (avoid for mutable state)
    private int unsafeCounter = 0;  // BAD: shared state

    // Helper method — acceptable use of declaration
    private String formatName(String first, String last) {
        return last.toUpperCase() + ", " + first;
    }
%>

<%-- Using the declaration's method in the page --%>
<p>Version: <%= APP_VERSION %></p>
<p>Name: <%= formatName("John", "Doe") %></p>

<%--
  Generated servlet (simplified):
  public final class page_jsp extends HttpJspBase {
      private static final String APP_VERSION = "2.1.0";
      private String formatName(String f, String l) { ... }
      public void _jspService(req, res) { ... }
  }
--%>`
    },
    {
      step: 3,
      title: "Expression <%= %> — Output a Value; Why Scripting is Discouraged",
      explanation:
        "An expression evaluates a Java expression and writes the result to the response output stream (equivalent to out.print(expr)). " +
        "The expression must be a complete value — no semicolon. " +
        "Modern replacement: ${expr} EL syntax is cleaner and works everywhere in the page (attributes, text, etc.). " +
        "Scriptlets/expressions are discouraged because: (1) mix logic + presentation, (2) hard to unit test, (3) IDE tooling is weaker, (4) compile errors appear at runtime not build time, (5) EL + JSTL achieves the same with less code.",
      code:
`<%-- Expression examples --%>
<%@ page import="java.time.LocalDate" %>

<%-- Legacy expression --%>
<p>Today: <%= LocalDate.now() %></p>
<p>User: <%= request.getAttribute("username") %></p>
<p>Length: <%= ((String)request.getAttribute("username")).length() %></p>

<%-- Modern EL equivalent (PREFERRED) --%>
<%-- <p>Today: \${today}</p>          set by servlet: req.setAttribute("today", LocalDate.now()) --%>
<%-- <p>User: \${username}</p>        set by servlet: req.setAttribute("username", ...) --%>
<%-- <p>Length: \${fn:length(username)}</p>  JSTL fn: --%>

<%--
  BEST PRACTICE: Move ALL Java logic to the Servlet/Controller.
  The JSP should only display data — use EL \${} to read attributes,
  and JSTL tags (c:if, c:forEach) for control flow.
  Zero scriptlets in JSP = clean, testable, maintainable code.
--%>`
    }
  ],

  keyTakeaways: [
    "Scriptlet <% %>: Java statements → placed in _jspService(). Variables are local (per-request).",
    "Declaration <%! %>: fields/methods → placed at class level. Instance fields are NOT thread-safe.",
    "Expression <%= %>: outputs a value → equivalent to out.print(expr). No semicolon allowed.",
    "Scripting elements are discouraged: they mix logic and presentation, are hard to test, and are replaced by EL + JSTL.",
    "EL ${expr} is the modern, preferred way to output values in JSP.",
    "The JSP should be a pure view: receive data as request/session attributes, display with EL + JSTL, no business logic."
  ],

  practiceQuestions: [
    mcq(
      "jsp-scr-q1",
      "Where in the generated servlet does code inside a scriptlet (<% %>) get placed?",
      [
        "At the class level, as an instance method",
        "Inside the _jspService() method, as statements",
        "Inside the jspInit() method",
        "In a separate static initializer block"
      ],
      "Inside the _jspService() method, as statements",
      "Scriptlet code is placed inside _jspService(HttpServletRequest, HttpServletResponse) as sequential statements. Declarations (<%! %>) go at the class level, not inside any method."
    ),
    mcq(
      "jsp-scr-q2",
      "Which of the following is a valid JSP expression?",
      [
        "<% out.print(user.getName()); %>",
        "<%! user.getName() %>",
        "<%= user.getName() %>",
        "${user.getName()}"
      ],
      "<%= user.getName() %>",
      "<%= expr %> is the JSP expression syntax — it evaluates the expression and writes the result to output. Note: no semicolon inside <%= %>. The EL syntax ${user.name} is preferred in modern JSPs but is technically Expression Language, not a JSP scripting expression."
    ),
    coding(
      "jsp-scr-c1",
      "Convert the following scriptlet-heavy JSP to use EL and JSTL instead (assume the servlet sets request attributes 'username' (String) and 'score' (int)). Show both the original scriptlet version and the improved EL+JSTL version.",
`<%-- Original scriptlet version --%>
<%@ page import="java.util.*" %>
<%
    String username = (String) request.getAttribute("username");
    int score = (Integer) request.getAttribute("score");
%>
<html><body>
  <p>Player: <%= username %></p>
  <%
      if (score >= 90) {
  %>
      <p>Grade: A</p>
  <%
      } else if (score >= 70) {
  %>
      <p>Grade: B</p>
  <%
      } else {
  %>
      <p>Grade: C or below</p>
  <%
      }
  %>
</body></html>`,
`<%-- Improved EL + JSTL version (PREFERRED) --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<html><body>
  <p>Player: \${username}</p>
  <c:choose>
    <c:when test="\${score >= 90}">
      <p>Grade: A</p>
    </c:when>
    <c:when test="\${score >= 70}">
      <p>Grade: B</p>
    </c:when>
    <c:otherwise>
      <p>Grade: C or below</p>
    </c:otherwise>
  </c:choose>
</body></html>
<%-- No Java code in the JSP — all logic in the Servlet controller --%>`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. JSP Implicit Objects
// ─────────────────────────────────────────────
const TOPIC_JSP_IMPLICIT = {
  id: "jsp-implicit",
  title: "JSP Implicit Objects",
  courseId: "java-advanced",
  section: "jsp",
  prev: "jsp-scripting",
  next: "jsp-actions",

  introduction:
    "JSP provides 9 implicit objects that are automatically available inside scriptlets and expressions without any declaration — the container creates and injects them. " +
    "These objects correspond to standard Servlet API types: request (HttpServletRequest), response (HttpServletResponse), out (JspWriter), session (HttpSession), application (ServletContext), config (ServletConfig), pageContext (PageContext), page (the current servlet instance), and exception (Throwable, only on error pages). " +
    "The most powerful is pageContext, which provides access to all four JSP scopes (page, request, session, application) and exposes all other implicit objects as methods. " +
    "Understanding scope hierarchy is critical for data visibility across pages.",

  realWorldAnalogy: {
    title: "Office Building Access Badges",
    body:
      "Think of a large office building with different access levels. 'page' scope is like a temporary visitor badge — valid only in one room (one JSP execution). " +
      "'request' scope is a day pass — valid for a single visit that may span multiple rooms (forwarded pages). " +
      "'session' scope is an employee ID — valid all day across many visits as long as you stay logged in. " +
      "'application' scope is a master key — valid for everyone in the building at all times. " +
      "The 9 implicit objects are pre-issued badges the building management (container) automatically hands you when you enter a JSP."
  },

  conceptSteps: [
    {
      step: 1,
      title: "The 9 Implicit Objects and Their Types",
      explanation:
        "The container declares and initializes these variables at the top of _jspService(): " +
        "request (HttpServletRequest), response (HttpServletResponse), out (JspWriter — buffered writer), session (HttpSession — null if session=false in page directive), " +
        "application (ServletContext — shared across all servlets/JSPs in the app), config (ServletConfig — JSP's own config), " +
        "pageContext (PageContext — access to all scopes and all other implicit objects), page (Object, this — current servlet instance), " +
        "exception (Throwable — only available when isErrorPage=true).",
      code:
`<%-- All 9 implicit objects available in scriptlets --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%
    // 1. request — HttpServletRequest
    String method = request.getMethod();         // "GET" or "POST"
    String param  = request.getParameter("id");

    // 2. response — HttpServletResponse
    response.setHeader("X-Frame-Options", "DENY");

    // 3. out — JspWriter (buffered, use to write output)
    out.println("<p>Hello from out.println</p>");

    // 4. session — HttpSession
    session.setAttribute("lastVisit", java.time.Instant.now());

    // 5. application — ServletContext (app-wide)
    String appName = application.getInitParameter("appName");

    // 6. config — ServletConfig
    String jspName = config.getServletName();

    // 7. pageContext — PageContext (most powerful)
    pageContext.setAttribute("msg", "page-scoped value"); // page scope

    // 8. page — the current JSP servlet instance (rarely used)
    String className = page.getClass().getName();

    // 9. exception — only on isErrorPage="true" pages
    // String errMsg = exception.getMessage();
%>`
    },
    {
      step: 2,
      title: "pageContext — Access to All Scopes",
      explanation:
        "PageContext is the most versatile implicit object. It exposes all four scopes via constants: PageContext.PAGE_SCOPE, PageContext.REQUEST_SCOPE, PageContext.SESSION_SCOPE, PageContext.APPLICATION_SCOPE. " +
        "pageContext.setAttribute(name, value, scope) sets an attribute in the specified scope. " +
        "pageContext.getAttribute(name, scope) retrieves from a specific scope. " +
        "pageContext.findAttribute(name) searches all scopes in order: page → request → session → application, returning the first match. " +
        "EL ${name} implicitly calls findAttribute() in the same scope order.",
      code:
`<%
    // Set attributes in different scopes via pageContext
    pageContext.setAttribute("msg", "I'm page-scoped",        PageContext.PAGE_SCOPE);
    pageContext.setAttribute("msg", "I'm request-scoped",     PageContext.REQUEST_SCOPE);
    pageContext.setAttribute("msg", "I'm session-scoped",     PageContext.SESSION_SCOPE);
    pageContext.setAttribute("msg", "I'm application-scoped", PageContext.APPLICATION_SCOPE);

    // findAttribute searches page → request → session → application
    // Returns "I'm page-scoped" (page scope wins, it's checked first)
    Object found = pageContext.findAttribute("msg");
    out.println(found); // "I'm page-scoped"

    // Access other implicit objects via pageContext
    HttpServletRequest  req  = (HttpServletRequest)  pageContext.getRequest();
    HttpSession         sess = (HttpSession)          pageContext.getSession();
    ServletContext      ctx  = (ServletContext)       pageContext.getServletContext();
    JspWriter           jspOut = pageContext.getOut();
%>
<%-- EL \${msg} also calls findAttribute internally --%>
<p>\${msg}</p>  <%-- outputs "I'm page-scoped" --%>`
    },
    {
      step: 3,
      title: "Scope Hierarchy and Practical Usage Patterns",
      explanation:
        "Choosing the right scope avoids memory leaks and stale data: " +
        "page scope — use for data needed only in the current JSP (e.g., loop variables), discarded after response. " +
        "request scope — use for data passed from Servlet to JSP via forward (most common in MVC). " +
        "session scope — use for user-specific data across requests (login info, cart). " +
        "application scope — use for app-wide shared data (config, caches); be careful with thread safety.",
      code:
`// SERVLET (Controller) — sets request-scoped attribute before forward
request.setAttribute("userList", userService.getAllUsers());
request.getRequestDispatcher("/WEB-INF/views/users.jsp").forward(request, response);

// users.jsp (View) — reads request-scoped attribute via EL
// \${userList} resolves because EL's findAttribute checks request scope

// Session-scoped: set in login servlet
session.setAttribute("loggedInUser", authenticatedUser);
// Any JSP can read: \${loggedInUser.name}

// Application-scoped: set in ServletContextListener
servletContext.setAttribute("config", loadConfig());
// Any JSP can read: \${applicationScope.config.maxUsers}

// Explicit scope access in EL:
// \${pageScope.msg}          — page scope only
// \${requestScope.userList}  — request scope only
// \${sessionScope.loggedInUser} — session scope only
// \${applicationScope.config}   — application scope only
// \${msg}                    — findAttribute (page→req→sess→app)`
    }
  ],

  keyTakeaways: [
    "9 implicit objects: request, response, out, session, application, config, pageContext, page, exception.",
    "pageContext is the most powerful — provides getAttribute/setAttribute for all 4 scopes and references to all other implicit objects.",
    "pageContext.findAttribute(name) searches page → request → session → application — same order as EL ${name}.",
    "Choose scope carefully: request for MVC data, session for user state, application for app-wide shared data.",
    "exception implicit object is only available on pages with isErrorPage='true'.",
    "In modern JSPs, access implicit objects via EL scope maps: ${requestScope.x}, ${sessionScope.x}, ${applicationScope.x}."
  ],

  practiceQuestions: [
    mcq(
      "jsp-imp-q1",
      "In what order does pageContext.findAttribute(name) search scopes?",
      [
        "application → session → request → page",
        "request → session → application → page",
        "page → request → session → application",
        "session → request → page → application"
      ],
      "page → request → session → application",
      "findAttribute searches from narrowest to widest scope: page, then request, then session, then application. EL ${name} uses the same order. To access a specific scope, use ${requestScope.name}, ${sessionScope.name}, etc."
    ),
    mcq(
      "jsp-imp-q2",
      "Which implicit object provides access to application-wide initialization parameters defined in web.xml?",
      ["config", "request", "application", "pageContext"],
      "application",
      "The 'application' implicit object is a ServletContext, which provides getInitParameter() for context-wide init params defined with <context-param> in web.xml. 'config' (ServletConfig) provides init params specific to just that JSP/Servlet's <init-param>."
    ),
    coding(
      "jsp-imp-c1",
      "Write a JSP snippet that: (1) reads a 'username' attribute from request scope, (2) reads a 'visitCount' attribute from session scope (default to 0 if null), (3) increments visitCount and stores it back in session scope, (4) displays both values. Use both scriptlet style AND the equivalent EL style (as comments).",
`<%-- visitTracker.jsp --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%
    // TODO: read username from request scope
    // TODO: read visitCount from session scope (default 0)
    // TODO: increment and store visitCount in session
%>
<html><body>
  <%-- TODO: display username and visitCount --%>
  <%-- Also show the EL equivalent as an HTML comment --%>
</body></html>`,
`<%-- visitTracker.jsp --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%
    String username   = (String) request.getAttribute("username");
    Integer visitCount = (Integer) session.getAttribute("visitCount");
    if (visitCount == null) visitCount = 0;
    visitCount++;
    session.setAttribute("visitCount", visitCount);
%>
<html><body>
  <p>Welcome, <%= username %>!</p>
  <p>You have visited <%= visitCount %> time(s).</p>

  <%-- EL + JSTL equivalent (PREFERRED — servlet increments the counter):
    <p>Welcome, \${username}!</p>
    <p>You have visited \${sessionScope.visitCount} time(s).</p>
  --%>
</body></html>`
    )
  ]
};

// ─────────────────────────────────────────────
// 5. JSP Standard Actions
// ─────────────────────────────────────────────
const TOPIC_JSP_ACTIONS = {
  id: "jsp-actions",
  title: "JSP Standard Actions",
  courseId: "java-advanced",
  section: "jsp",
  prev: "jsp-implicit",
  next: "expression-lang",

  introduction:
    "JSP Standard Actions are XML-style tags built into the JSP specification — no taglib directive needed. They provide portable, container-independent functionality for including resources, forwarding requests, working with JavaBeans, and more. " +
    "Key actions: <jsp:include> (dynamic include at request time), <jsp:forward> (forward to another resource), <jsp:param> (add parameters to include/forward), <jsp:useBean> (declare/find a JavaBean), <jsp:setProperty> and <jsp:getProperty> (Bean property access). " +
    "Understanding when to use <jsp:include> vs <%@ include %> and <jsp:forward> vs response.sendRedirect() is a frequently tested concept. " +
    "The <jsp:plugin> action (for Java applets) is obsolete and should not be used.",

  realWorldAnalogy: {
    title: "Modular Building Blocks",
    body:
      "Think of a JSP page as assembling a report from reusable modules. <jsp:include> is like calling a colleague mid-task to add their section to your report (they do their work at request time and hand you the output). " +
      "<jsp:forward> is like handing the entire report-writing task to another colleague — you stop working and they take over completely. " +
      "<jsp:useBean> is like finding or creating a data object (a briefcase) that holds structured information, and <jsp:setProperty>/<jsp:getProperty> let you put items in or take them out of that briefcase."
  },

  conceptSteps: [
    {
      step: 1,
      title: "<jsp:include> and <jsp:forward> with <jsp:param>",
      explanation:
        "<jsp:include page='url' flush='true'/> dispatches to the specified page at request time, includes its output, then continues. " +
        "Unlike <%@ include %>, the included page is a separate compilation unit and changes are reflected without recompiling the parent. " +
        "<jsp:forward page='url'/> transfers control to the target page — the original JSP stops processing (content written to out before the forward may be lost if already flushed). " +
        "<jsp:param name='key' value='val'/> adds query parameters to include or forward, accessible via request.getParameter().",
      code:
`<%-- Dynamic include: header is executed at request time --%>
<jsp:include page="/WEB-INF/includes/header.jsp" flush="true">
  <jsp:param name="pageTitle" value="Product List" />
</jsp:include>

<main>
  <p>Main content...</p>
</main>

<%-- Forward: hands off to another resource (stops this JSP) --%>
<%
    boolean authorized = (Boolean) request.getAttribute("authorized");
    if (!authorized) {
%>
    <jsp:forward page="/WEB-INF/views/unauthorized.jsp">
      <jsp:param name="reason" value="Insufficient permissions" />
    </jsp:forward>
<%
    }
%>

<%-- In header.jsp, read the param: --%>
<%-- String title = request.getParameter("pageTitle"); --%>`
    },
    {
      step: 2,
      title: "<jsp:useBean>, <jsp:setProperty>, <jsp:getProperty>",
      explanation:
        "<jsp:useBean id='bean' class='pkg.ClassName' scope='request|session|page|application'/> looks up an existing bean in the specified scope or creates a new one if not found. " +
        "<jsp:setProperty name='bean' property='*'/> auto-populates bean properties from request parameters with matching names (powerful for form processing). " +
        "<jsp:setProperty name='bean' property='field' value='${expr}'/> sets a specific property. " +
        "<jsp:getProperty name='bean' property='field'/> outputs the property value. " +
        "These actions are largely replaced by EL + JSTL in modern code.",
      code:
`<%-- JavaBean class (must have no-arg constructor + getters/setters) --%>
// com.example.UserBean.java
// public class UserBean {
//   private String name; private String email;
//   public String getName() { return name; }
//   public void setName(String n) { name = n; }
//   public String getEmail() { return email; }
//   public void setEmail(String e) { email = e; }
// }

<%-- JSP using Bean actions --%>
<%@ page contentType="text/html; charset=UTF-8" %>

<%-- Find or create UserBean in request scope --%>
<jsp:useBean id="user" class="com.example.UserBean" scope="request" />

<%-- Auto-populate from request params (form field names must match property names) --%>
<jsp:setProperty name="user" property="*" />

<%-- Or set a specific property --%>
<jsp:setProperty name="user" property="name" value="Alice" />

<html><body>
  <p>Name: <jsp:getProperty name="user" property="name" /></p>
  <p>Email: <jsp:getProperty name="user" property="email" /></p>
  <%-- EL equivalent (PREFERRED): \${user.name}, \${user.email} --%>
</body></html>`
    },
    {
      step: 3,
      title: "<jsp:forward> vs sendRedirect() — When to Use Each",
      explanation:
        "<jsp:forward> (and RequestDispatcher.forward()) is a server-side operation: the original request/response objects are passed to the target — the browser URL does not change, and request attributes are preserved. " +
        "response.sendRedirect() sends an HTTP 302 to the browser, which makes a NEW request to the target URL — the browser URL changes, request attributes are lost (session/cookies persist). " +
        "Use forward when: staying within the same app and want to share request data (MVC pattern). " +
        "Use redirect when: after a POST (Post-Redirect-Get pattern to prevent duplicate submission), navigating to a different domain, or when the URL must update.",
      code:
`// In a Servlet — forward (server-side, preserves request attributes)
request.setAttribute("message", "Login successful!");
request.getRequestDispatcher("/WEB-INF/views/dashboard.jsp")
       .forward(request, response);
// Browser URL: still shows /login — user sees dashboard content
// request.getAttribute("message") available in dashboard.jsp

// In a Servlet — redirect (client-side, new request)
response.sendRedirect(request.getContextPath() + "/dashboard");
// Browser URL changes to /dashboard
// request attributes LOST — use session for data that must survive redirect

// JSP equivalent of forward:
// <jsp:forward page="/WEB-INF/views/dashboard.jsp" />

// POST-Redirect-GET pattern (prevents duplicate form submission):
// 1. Browser POSTs form to /order
// 2. Servlet processes order, then: response.sendRedirect("/order-confirm")
// 3. Browser GETs /order-confirm — refreshing won't resubmit the order`
    }
  ],

  keyTakeaways: [
    "<jsp:include> is dynamic (request-time); <%@ include %> is static (translation-time).",
    "<jsp:forward> transfers control server-side — URL stays the same, request attributes are preserved.",
    "response.sendRedirect() sends HTTP 302 — browser makes a new request, URL changes, request attributes lost.",
    "<jsp:useBean> finds or creates a JavaBean in the specified scope; property='*' auto-populates from request params.",
    "Use <jsp:param> to pass additional parameters to included/forwarded pages.",
    "Post-Redirect-Get (PRG) pattern uses sendRedirect after POST to prevent duplicate form submissions on refresh."
  ],

  practiceQuestions: [
    mcq(
      "jsp-act-q1",
      "Which JSP standard action performs a server-side transfer where the browser URL does NOT change?",
      ["<jsp:include>", "<jsp:redirect>", "<jsp:forward>", "<jsp:param>"],
      "<jsp:forward>",
      "<jsp:forward> (and RequestDispatcher.forward()) performs a server-side handoff — the browser never sees a new URL. The request and response objects are passed to the target. response.sendRedirect() is the client-side approach that changes the URL."
    ),
    mcq(
      "jsp-act-q2",
      "What does <jsp:setProperty name='user' property='*' /> do?",
      [
        "Sets all properties of the bean to null",
        "Copies all session attributes into the bean",
        "Auto-populates bean properties from request parameters with matching names",
        "Sets a wildcard property named '*' on the bean"
      ],
      "Auto-populates bean properties from request parameters with matching names",
      "property='*' is a shorthand that matches each request parameter name to a bean property of the same name and calls the corresponding setter. This is useful for populating a form-backing bean automatically."
    ),
    coding(
      "jsp-act-c1",
      "Write a JSP that: (1) uses <jsp:useBean> to find or create a 'com.example.ProductBean' in request scope with id 'product', (2) uses <jsp:setProperty> to auto-populate it from request parameters, (3) dynamically includes a '/WEB-INF/includes/navbar.jsp' with a param 'activePage' = 'products', (4) displays product.name and product.price using <jsp:getProperty>.",
`<%-- product-detail.jsp --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%-- TODO: useBean for ProductBean in request scope --%>
<%-- TODO: setProperty to auto-populate from params --%>
<html><body>
  <%-- TODO: dynamic include navbar with activePage param --%>
  <h1>Product Details</h1>
  <%-- TODO: getProperty for name and price --%>
</body></html>`,
`<%-- product-detail.jsp --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<jsp:useBean id="product" class="com.example.ProductBean" scope="request" />
<jsp:setProperty name="product" property="*" />
<html><body>
  <jsp:include page="/WEB-INF/includes/navbar.jsp" flush="true">
    <jsp:param name="activePage" value="products" />
  </jsp:include>
  <h1>Product Details</h1>
  <p>Name: <jsp:getProperty name="product" property="name" /></p>
  <p>Price: <jsp:getProperty name="product" property="price" /></p>
  <%-- EL equivalent: \${product.name}, \${product.price} --%>
</body></html>`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. Expression Language (EL)
// ─────────────────────────────────────────────
const TOPIC_EXPRESSION_LANG = {
  id: "expression-lang",
  title: "Expression Language (EL)",
  courseId: "java-advanced",
  section: "jsp",
  prev: "jsp-actions",
  next: "jstl",

  introduction:
    "Expression Language (EL) was introduced in JSP 2.0 to provide a concise, scriptlet-free way to access data in JSP pages. The ${expression} syntax evaluates at request time and writes the result to the response. " +
    "EL can access request/session/application attributes, request parameters, headers, cookies, and the pageContext — all without any Java code in the JSP. " +
    "EL supports arithmetic, relational, logical, conditional (?:), and empty operators, as well as dot notation and bracket notation for navigating object graphs. " +
    "EL functions (e.g., fn:length, fn:toUpperCase from JSTL) extend EL with utility operations. Using EL over scriptlets produces cleaner, more maintainable, and more testable JSPs.",

  realWorldAnalogy: {
    title: "Smart Template Placeholders",
    body:
      "EL is like a modern mail-merge system for documents. Instead of embedding a macro language (Java) in your letter template, you write ${customer.firstName} as a clean placeholder. " +
      "The merge engine (JSP container) looks up the 'customer' object from available data sources (page/request/session/application) and substitutes the value automatically. " +
      "You don't need to know what kind of object 'customer' is or how to cast it — the engine handles that. " +
      "EL operators let you do basic math and comparisons directly in the template: ${order.total * 1.1} or ${empty cart ? 'Nothing in cart' : cart.size}."
  },

  conceptSteps: [
    {
      step: 1,
      title: "EL Syntax: Attribute Access and Navigation",
      explanation:
        "EL uses ${expr} to output a value. It automatically calls pageContext.findAttribute() to search page → request → session → application scopes. " +
        "Dot notation (${user.name}) calls getUser().getName() on the found object (JavaBean convention). " +
        "Bracket notation (${user['first-name']}) is needed for map keys with special characters, array index access, or dynamic property names. " +
        "Explicit scope access: ${requestScope.user}, ${sessionScope.cart}, ${applicationScope.config}. " +
        "Request parameters: ${param.username}. Headers: ${header['User-Agent']}. Cookies: ${cookie.sessionId.value}.",
      code:
`<%-- EL attribute access examples --%>

<%-- Servlet sets: request.setAttribute("order", orderObj); --%>
<p>Order ID: \${order.id}</p>
<p>Customer:  \${order.customer.fullName}</p>
<p>Items:     \${order.itemList[0].productName}</p>

<%-- Explicit scope access --%>
<p>Logged-in user: \${sessionScope.loggedInUser.username}</p>
<p>App version:    \${applicationScope.appVersion}</p>

<%-- Request parameters (URL: /search?q=java) --%>
<p>Search term: \${param.q}</p>

<%-- Map access (bracket notation for key with special char) --%>
<%-- Servlet sets: request.setAttribute("headers", headerMap) --%>
<p>Content-Type: \${headers['Content-Type']}</p>

<%-- Cookie access --%>
<p>Session cookie: \${cookie.JSESSIONID.value}</p>

<%-- pageContext access --%>
<p>Context path: \${pageContext.request.contextPath}</p>`
    },
    {
      step: 2,
      title: "EL Operators: Arithmetic, Relational, Logical, Conditional, empty",
      explanation:
        "Arithmetic: +, -, *, / (or div), % (or mod). " +
        "Relational: == (or eq), != (or ne), < (or lt), > (or gt), <= (or le), >= (or ge). " +
        "Logical: && (or and), || (or or), ! (or not). " +
        "Conditional: ${condition ? trueVal : falseVal}. " +
        "empty operator: ${empty x} returns true if x is null, empty string, empty array/list/map. " +
        "Note: EL is null-safe — ${user.address.city} returns empty string (not NullPointerException) if any part of the chain is null.",
      code:
`<%-- Arithmetic --%>
<p>Subtotal: \${cart.totalPrice * 1.08}</p>          <%-- 8% tax --%>
<p>Avg price: \${cart.totalPrice / cart.itemCount}</p>
<p>Remainder: \${totalItems mod 3}</p>               <%-- mod or % --%>

<%-- Relational and conditional --%>
<p>\${score >= 90 ? 'A' : (score >= 70 ? 'B' : 'C')}</p>

<%-- empty operator --%>
<p>\${empty cart ? 'Your cart is empty' : 'Items in cart: '.concat(cart.size)}</p>
<p>\${empty userList ? 'No users found' : 'Users loaded'}</p>

<%-- Logical --%>
<p>\${isAdmin and isActive ? 'Active Admin' : 'Regular User'}</p>
<p>\${not empty username and username.length() > 3 ? 'Valid' : 'Invalid'}</p>

<%-- Null-safe navigation: no NullPointerException --%>
<%-- If user is null or user.address is null: --%>
<p>City: \${user.address.city}</p>  <%-- outputs "" not exception --%>

<%-- EL comparison with string literals --%>
<p>\${user.role eq 'ADMIN' ? 'Admin Panel' : 'User Panel'}</p>`
    },
    {
      step: 3,
      title: "EL Functions — fn: Library",
      explanation:
        "EL functions extend EL with utility methods. The JSTL functions library (prefix fn:) provides common string and collection utilities. " +
        "Declare: <%@ taglib prefix='fn' uri='http://java.sun.com/jsp/jstl/functions' %>. " +
        "Common functions: fn:length(collection|string), fn:toUpperCase(s), fn:toLowerCase(s), fn:trim(s), fn:contains(s, sub), fn:startsWith(s, prefix), fn:endsWith(s, suffix), fn:replace(s, old, new), fn:split(s, delim), fn:join(array, sep), fn:substring(s, start, end), fn:indexOf(s, sub). " +
        "Why EL over scriptlets: no Java code in JSP, designer-friendly, null-safe, shorter and more readable.",
      code:
`<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ taglib prefix="c"  uri="http://java.sun.com/jsp/jstl/core" %>

<%-- fn:length — works on String, Collection, Map, array --%>
<p>Items in cart: \${fn:length(cart.items)}</p>
<p>Name length: \${fn:length(user.name)}</p>

<%-- String manipulation --%>
<p>Upper: \${fn:toUpperCase(product.name)}</p>
<p>Trimmed: \${fn:trim(user.input)}</p>

<%-- Conditional based on fn: result --%>
<c:if test="\${fn:contains(user.email, '@company.com')}">
  <p>Internal user</p>
</c:if>

<%-- fn:split and fn:join --%>
<c:set var="tags" value="\${fn:split(product.tags, ',')}" />
<c:forEach var="tag" items="\${tags}">
  <span class="tag">\${fn:trim(tag)}</span>
</c:forEach>

<%-- fn:replace --%>
<p>\${fn:replace(description, 'TODO', '<em>coming soon</em>')}</p>

<%-- fn:substring (0-indexed, end is exclusive) --%>
<p>Preview: \${fn:substring(article.body, 0, 100)}...</p>`
    }
  ],

  keyTakeaways: [
    "${expr} evaluates EL; automatically searches page→request→session→application scopes.",
    "Dot notation ${obj.prop} uses JavaBean getters; bracket notation ${map['key']} handles special chars and dynamic keys.",
    "EL is null-safe — ${a.b.c} returns '' not NullPointerException if any part is null.",
    "empty operator: ${empty x} is true when x is null, '', empty array/list/map.",
    "fn: functions (fn:length, fn:contains, fn:toUpperCase) require <%@ taglib prefix='fn' uri='...' %>.",
    "EL over scriptlets: no Java in JSP, null-safe, designer-readable, shorter code."
  ],

  practiceQuestions: [
    mcq(
      "el-q1",
      "What does ${empty userList} evaluate to when userList is an empty ArrayList?",
      ["false", "true", "null", "0"],
      "true",
      "The EL 'empty' operator returns true when the value is null, an empty string, an empty array, or an empty Collection/Map. An empty ArrayList satisfies this condition, so ${empty userList} is true."
    ),
    mcq(
      "el-q2",
      "Which EL expression correctly accesses a request parameter named 'page' from the URL /products?page=2?",
      ["${request.page}", "${param['page']}", "${requestParam.page}", "${pageContext.param.page}"],
      "${param['page']}",
      "${param.page} or ${param['page']} both access request parameters. The 'param' implicit EL object maps to request.getParameter(). ${requestScope.page} would look for a request attribute, not a parameter."
    ),
    coding(
      "el-c1",
      "Write a JSP snippet using EL and JSTL that: (1) shows a user's full name (user.firstName + ' ' + user.lastName) — use fn:toUpperCase on lastName, (2) shows 'VIP Member' if user.purchaseCount > 100 else 'Regular Member', (3) iterates over user.favoriteCategories (List<String>) and displays each; show 'No favorites' if empty.",
`<%@ page contentType="text/html; charset=UTF-8" %>
<%-- TODO: taglib directives for c: and fn: --%>
<html><body>
  <%-- TODO: display full name with lastName in uppercase --%>
  <%-- TODO: conditional membership level --%>
  <%-- TODO: iterate favorite categories or show 'No favorites' --%>
</body></html>`,
`<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c"  uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<html><body>
  <p>Name: \${user.firstName} \${fn:toUpperCase(user.lastName)}</p>

  <p>\${user.purchaseCount > 100 ? 'VIP Member' : 'Regular Member'}</p>

  <c:choose>
    <c:when test="\${empty user.favoriteCategories}">
      <p>No favorites</p>
    </c:when>
    <c:otherwise>
      <ul>
        <c:forEach var="cat" items="\${user.favoriteCategories}">
          <li>\${cat}</li>
        </c:forEach>
      </ul>
    </c:otherwise>
  </c:choose>
</body></html>`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. JSTL
// ─────────────────────────────────────────────
const TOPIC_JSTL = {
  id: "jstl",
  title: "JSTL",
  courseId: "java-advanced",
  section: "jsp",
  prev: "expression-lang",
  next: "custom-tags",

  introduction:
    "JSTL (JavaServer Pages Standard Tag Library) provides a collection of useful JSP tags that encapsulate common presentation logic — eliminating the need for scriptlets. It ships as jstl.jar + standard.jar (or jstl-1.2.jar in newer versions). " +
    "JSTL has 5 tag libraries: Core (c:) for flow control and data manipulation, Format (fmt:) for dates/numbers/i18n, SQL (sql:) for direct DB access in JSP (discouraged), XML (x:) for XML processing, and Functions (fn:) for string utilities. " +
    "JSTL + EL together replace virtually all scriptlet use cases — they are the standard approach for JSP presentation logic. " +
    "Understanding the Core library thoroughly (c:if, c:choose, c:forEach, c:set, c:out, c:url, c:redirect) is essential for any Java web developer.",

  realWorldAnalogy: {
    title: "Pre-Built Lego Pieces",
    body:
      "Before JSTL, JSP developers had to hand-craft Java code (scriptlets) for common tasks like looping over a list or conditionally showing content — like building everything from raw Lego bricks. " +
      "JSTL provides pre-built, tested 'Lego pieces' for these common patterns: <c:forEach> is the loop piece, <c:if> is the conditional piece, <fmt:formatDate> is the date-display piece. " +
      "You just snap them together with EL ${} placeholders and you have a clean, readable, maintainable JSP page — no custom Java code needed for standard presentation tasks. " +
      "The pieces are standardized by the Java EE spec, so they work identically across all compliant containers."
  },

  conceptSteps: [
    {
      step: 1,
      title: "JSTL Core Library — Flow Control and Data Tags",
      explanation:
        "c:if test='${cond}': renders body if condition is true (no else — use c:choose for if-else). " +
        "c:choose / c:when / c:otherwise: multi-branch conditional (like switch or if-elseif-else). " +
        "c:forEach var='item' items='${list}': iterates over Collection, array, Map, or CSV string. varStatus='vs' provides: vs.index (0-based), vs.count (1-based), vs.first, vs.last. " +
        "c:set var='name' value='${expr}' scope='request': sets an EL variable in a scope. " +
        "c:remove var='name' scope='session': removes a scoped attribute. " +
        "c:out value='${expr}' default='N/A' escapeXml='true': outputs with XSS-safe HTML escaping (preferred over bare ${expr}).",
      code:
`<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<%-- c:set and c:out --%>
<c:set var="discount" value="\${user.isPremium ? 0.2 : 0.0}" scope="request" />
<p>Discount: <c:out value="\${discount}" default="0" /></p>

<%-- c:if (no else branch) --%>
<c:if test="\${not empty errorMessage}">
  <div class="alert">\${errorMessage}</div>
</c:if>

<%-- c:choose / c:when / c:otherwise --%>
<c:choose>
  <c:when test="\${user.role eq 'ADMIN'}"><p>Admin Panel</p></c:when>
  <c:when test="\${user.role eq 'MOD'}"><p>Moderator Panel</p></c:when>
  <c:otherwise><p>User Panel</p></c:otherwise>
</c:choose>

<%-- c:forEach with varStatus --%>
<table>
<c:forEach var="order" items="\${orderList}" varStatus="vs">
  <tr class="\${vs.index % 2 == 0 ? 'even' : 'odd'}">
    <td>\${vs.count}</td>
    <td>\${order.id}</td>
    <td>\${order.total}</td>
    <td>\${vs.first ? 'FIRST' : ''}\${vs.last ? 'LAST' : ''}</td>
  </tr>
</c:forEach>
</table>`
    },
    {
      step: 2,
      title: "JSTL Core — URL, Redirect, Import; Format Library",
      explanation:
        "c:url value='/path' var='myUrl': builds a URL with context path prepended and JSESSIONID encoded if cookies disabled. Use for all links/actions. " +
        "c:redirect url='${url}': sends HTTP redirect from JSP. " +
        "c:import url='http://...' var='content': imports content from a URL (local or external) into a variable. " +
        "fmt: library: fmt:formatDate value='${date}' pattern='yyyy-MM-dd' (formats java.util.Date), fmt:formatNumber value='${price}' type='currency' currencySymbol='$', fmt:message key='label.welcome' (i18n from resource bundle — requires fmt:setBundle or web.xml config).",
      code:
`<%@ taglib prefix="c"   uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<%-- c:url: always use for links (handles context path + session encoding) --%>
<c:url value="/products/detail" var="detailUrl">
  <c:param name="id" value="\${product.id}" />
</c:url>
<a href="\${detailUrl}">View Details</a>
<%-- Renders: <a href="/myApp/products/detail;jsessionid=...?id=42">... --%>

<%-- fmt:formatDate --%>
<p>Order date: <fmt:formatDate value="\${order.date}" pattern="MMMM d, yyyy" /></p>
<p>Time: <fmt:formatDate value="\${order.date}" type="time" timeStyle="short" /></p>

<%-- fmt:formatNumber --%>
<p>Price: <fmt:formatNumber value="\${product.price}" type="currency" /></p>
<p>Tax rate: <fmt:formatNumber value="\${taxRate}" type="percent" /></p>

<%-- i18n with resource bundle (messages_en.properties must be on classpath) --%>
<fmt:setLocale value="\${sessionScope.locale}" />
<fmt:setBundle basename="com.example.messages" />
<h1><fmt:message key="label.welcome" /></h1>
<fmt:message key="label.greeting">
  <fmt:param value="\${user.name}" />
</fmt:message>`
    },
    {
      step: 3,
      title: "JSTL Best Practices and Replacing Scriptlets",
      explanation:
        "The SQL library (sql:query, sql:update) allows direct DB access from JSP — strongly discouraged because it violates MVC separation and is not maintainable. Always access data via the Controller/Service layer. " +
        "The XML library (x:forEach, x:if) processes XML documents — rarely needed now that Jackson/GSON handle XML/JSON in the backend. " +
        "Best practice pattern: Servlet fetches data → sets request/session attributes → forwards to JSP → JSP uses JSTL + EL to display, with zero Java code. " +
        "c:out is preferred over bare ${} for user-supplied data because escapeXml='true' (default) prevents XSS attacks.",
      code:
`<%-- COMPLETE JSTL + EL JSP example (zero scriptlets) --%>
<%@ page contentType="text/html; charset=UTF-8" session="false" %>
<%@ taglib prefix="c"   uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn"  uri="http://java.sun.com/jsp/jstl/functions" %>

<!DOCTYPE html>
<html lang="en"><head>
  <title>Product Catalog</title>
</head><body>

<h1>Products (\${fn:length(productList)} total)</h1>

<c:if test="\${empty productList}">
  <p>No products available.</p>
</c:if>

<c:forEach var="p" items="\${productList}" varStatus="s">
  <c:url value="/product/detail" var="link">
    <c:param name="id" value="\${p.id}"/>
  </c:url>
  <div class="\${s.index % 2 == 0 ? 'row-even' : 'row-odd'}">
    <a href="\${link}"><c:out value="\${p.name}" /></a>
    — <fmt:formatNumber value="\${p.price}" type="currency"/>
    <c:if test="\${p.onSale}"><span class="badge">SALE</span></c:if>
  </div>
</c:forEach>

</body></html>`
    }
  ],

  keyTakeaways: [
    "JSTL 5 libraries: Core (c:), Format (fmt:), Functions (fn:), SQL (sql: — avoid), XML (x: — rarely used).",
    "c:forEach varStatus gives index (0-based), count (1-based), first, last — useful for styling alternate rows.",
    "c:out escapes HTML by default (escapeXml='true') — use it for user-supplied data to prevent XSS.",
    "c:url prepends context path and optionally appends JSESSIONID — always use for links in web apps.",
    "fmt:formatDate and fmt:formatNumber handle locale-sensitive date/number/currency formatting.",
    "Avoid sql: tags in JSP — all DB access belongs in the Service/DAO layer, not the view."
  ],

  practiceQuestions: [
    mcq(
      "jstl-q1",
      "Which JSTL tag automatically HTML-escapes user-supplied content to prevent XSS?",
      ["<c:set>", "<c:if>", "<c:out>", "<c:forEach>"],
      "<c:out>",
      "<c:out value='${userInput}' /> escapes HTML special characters (<, >, &, \", ') by default (escapeXml='true'). Using bare ${userInput} does NOT escape HTML, making it vulnerable to XSS if the data comes from user input."
    ),
    mcq(
      "jstl-q2",
      "In a c:forEach loop, which varStatus property gives the 1-based iteration count?",
      ["varStatus.index", "varStatus.count", "varStatus.position", "varStatus.number"],
      "varStatus.count",
      "varStatus.count is 1-based (starts at 1). varStatus.index is 0-based (starts at 0). varStatus.first and varStatus.last are booleans indicating the first and last iterations."
    ),
    coding(
      "jstl-c1",
      "Write a complete JSP using JSTL Core and Format that displays an order summary: (1) show 'No orders' if orderList is empty, (2) otherwise show a table with columns: #, Order ID, Date (formatted as 'MMM dd yyyy'), Amount (formatted as currency), Status; (3) alternate row styling using varStatus; (4) show total order count at bottom using fn:length.",
`<%@ page contentType="text/html; charset=UTF-8" %>
<%-- TODO: taglib directives --%>
<html><body>
  <h2>Order Summary</h2>
  <%-- TODO: show 'No orders' if empty --%>
  <%-- TODO: table with forEach, formatted date and currency, alternating rows --%>
  <%-- TODO: total count at bottom --%>
</body></html>`,
`<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c"   uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn"  uri="http://java.sun.com/jsp/jstl/functions" %>
<html><body>
  <h2>Order Summary</h2>
  <c:choose>
    <c:when test="\${empty orderList}">
      <p>No orders found.</p>
    </c:when>
    <c:otherwise>
      <table border="1">
        <tr><th>#</th><th>Order ID</th><th>Date</th><th>Amount</th><th>Status</th></tr>
        <c:forEach var="o" items="\${orderList}" varStatus="s">
          <tr style="background:\${s.index % 2 == 0 ? '#f9f9f9' : '#ffffff'}">
            <td>\${s.count}</td>
            <td><c:out value="\${o.id}"/></td>
            <td><fmt:formatDate value="\${o.date}" pattern="MMM dd yyyy"/></td>
            <td><fmt:formatNumber value="\${o.amount}" type="currency"/></td>
            <td><c:out value="\${o.status}"/></td>
          </tr>
        </c:forEach>
      </table>
      <p>Total orders: \${fn:length(orderList)}</p>
    </c:otherwise>
  </c:choose>
</body></html>`
    )
  ]
};

// ─────────────────────────────────────────────
// 8. Custom Tags
// ─────────────────────────────────────────────
const TOPIC_CUSTOM_TAGS = {
  id: "custom-tags",
  title: "Custom Tags",
  courseId: "java-advanced",
  section: "jsp",
  prev: "jstl",
  next: "sm-cookies",

  introduction:
    "Custom tags allow developers to create reusable JSP components encapsulating complex rendering logic behind clean XML-style tags — similar to JSTL but application-specific. " +
    "There are three approaches: (1) Simple Tag (implements SimpleTag — recommended for new code), (2) Tag Files (.tag files in WEB-INF/tags — simplest, pure JSP syntax), and (3) Classic Tag (implements Tag/BodyTag — complex, legacy). " +
      "All custom tag libraries require a TLD (Tag Library Descriptor) XML file that maps tag names to handler classes, and a <%@ taglib %> directive in the JSP. " +
      "Custom tags are ideal for: reusable UI components (pagination, data tables, form fields), encapsulating complex EL logic, and maintaining DRY principles across many JSP pages.",

  realWorldAnalogy: {
    title: "Custom HTML Elements",
    body:
      "Before web components existed, front-end developers wrote the same table-generation code on every page. Custom tags in JSP are the server-side equivalent of today's custom HTML elements or React components — you define the component once (in a tag handler or .tag file) and use it across all pages as <mylib:dataTable data='${list}' columns='name,price,qty'/>. " +
      "The TLD file is like the component's documentation manifest — it tells the container what attributes the tag accepts, what class handles it, and whether it has a body. " +
      "Tag files are the simplest approach: write a JSP-like .tag file in WEB-INF/tags/, no Java class needed."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Tag Files — Simplest Approach (WEB-INF/tags/)",
      explanation:
        "A .tag file is a JSP-like file placed in WEB-INF/tags/ (or a subdirectory). It can use <%@ attribute %> to declare attributes and <%@ variable %> for exported variables. " +
        "No Java class needed, no TLD required for WEB-INF/tags/ — the container auto-discovers them. " +
        "Register with: <%@ taglib prefix='mylib' tagdir='/WEB-INF/tags' %>. " +
        "Use: <mylib:greeting name='Alice'/>. " +
        "Tag files are ideal for simple UI fragments that would otherwise be duplicated across pages.",
      code:
`<!-- WEB-INF/tags/greeting.tag -->
<%@ tag description="Renders a greeting banner" pageEncoding="UTF-8" %>
<%@ attribute name="name" required="true" type="java.lang.String" %>
<%@ attribute name="role" required="false" type="java.lang.String"
              description="User role: ADMIN or USER" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<div class="greeting-banner">
  <h2>Welcome, \${name}!</h2>
  <c:if test="\${role eq 'ADMIN'}">
    <span class="badge admin">Administrator</span>
  </c:if>
  <c:if test="\${empty role or role eq 'USER'}">
    <span class="badge user">Member</span>
  </c:if>
</div>

<!-- Usage in any JSP: -->
<!-- <%@ taglib prefix="mylib" tagdir="/WEB-INF/tags" %> -->
<!-- <mylib:greeting name="\${user.name}" role="\${user.role}" /> -->`
    },
    {
      step: 2,
      title: "Simple Tag Handler (Java Class)",
      explanation:
        "A Simple Tag implements javax.servlet.jsp.tagext.SimpleTag (or extends SimpleTagSupport). " +
        "Key method: doTag() — contains the tag's logic. Called once per tag use. " +
        "Attributes are mapped via setters. Body access via getJspBody().invoke(writer). " +
        "Register in TLD file: describes tag name, handler class, and attribute metadata. " +
        "Place TLD in WEB-INF/ or META-INF/ (in a JAR). Reference with <%@ taglib prefix='mylib' uri='http://mycompany.com/tags' %>.",
      code:
`// 1. Tag handler class
package com.example.tags;
import javax.servlet.jsp.tagext.*;
import javax.servlet.jsp.*;
import java.io.IOException;

public class AlertTag extends SimpleTagSupport {
    private String type = "info";   // attribute with default
    private String message;

    public void setType(String type)       { this.type = type; }
    public void setMessage(String message) { this.message = message; }

    @Override
    public void doTag() throws JspException, IOException {
        JspWriter out = getJspContext().getOut();
        out.println("<div class=\\"alert alert-" + type + "\\">");
        out.println(message != null ? message : "");
        // Include body content if present
        if (getJspBody() != null) {
            getJspBody().invoke(null); // null = write to page's JspWriter
        }
        out.println("</div>");
    }
}

// 2. TLD file: WEB-INF/mytaglib.tld
// <taglib xmlns="http://java.sun.com/xml/ns/javaee" version="2.1">
//   <tlib-version>1.0</tlib-version>
//   <short-name>mylib</short-name>
//   <uri>http://mycompany.com/tags</uri>
//   <tag>
//     <name>alert</name>
//     <tag-class>com.example.tags.AlertTag</tag-class>
//     <body-content>scriptless</body-content>
//     <attribute><name>type</name><required>false</required></attribute>
//     <attribute><name>message</name><required>false</required></attribute>
//   </tag>
// </taglib>`
    },
    {
      step: 3,
      title: "Using Custom Tags in JSPs and When to Choose Each Approach",
      explanation:
        "After creating the handler and TLD, register and use in JSP. " +
        "Decision guide: Tag File — pure presentation, no complex Java logic, team has JSP skills; " +
        "Simple Tag — needs Java processing, reusable across projects (package in JAR), complex attribute validation; " +
        "Classic Tag (Tag/BodyTag) — only for legacy code maintenance, avoid for new development. " +
        "Custom tags shine for: pagination controls, breadcrumb navigation, permission-aware menus, formatted data tables.",
      code:
`<%-- Using a custom tag library in JSP --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="mylib" tagdir="/WEB-INF/tags" %>
<%-- OR for Java-based tags: --%>
<%-- <%@ taglib prefix="mylib" uri="http://mycompany.com/tags" %> --%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<html><body>

  <%-- Tag file usage --%>
  <mylib:greeting name="\${user.name}" role="\${user.role}" />

  <%-- Java-based simple tag usage --%>
  <mylib:alert type="warning" message="Your session expires in 5 minutes." />

  <%-- Tag with body content --%>
  <mylib:alert type="error">
    <strong>Access denied:</strong> You do not have permission to view this page.
  </mylib:alert>

  <%-- Custom pagination tag (common real-world use case) --%>
  <%-- <mylib:paginate currentPage="\${page}" totalPages="\${totalPages}"
                        baseUrl="/products" /> --%>

</body></html>`
    }
  ],

  keyTakeaways: [
    "Three approaches: Tag Files (simplest — .tag in WEB-INF/tags/), Simple Tag (Java class, TLD), Classic Tag (legacy — avoid).",
    "Tag files use <%@ attribute %> to declare parameters — no Java class or TLD needed.",
    "Simple Tag extends SimpleTagSupport and implements doTag() — one method, clean API.",
    "TLD (Tag Library Descriptor) maps tag names to handler classes and declares attributes.",
    "Register tags with <%@ taglib prefix='x' tagdir='/WEB-INF/tags' %> for tag files, or uri='...' for Java-based.",
    "Use custom tags for reusable UI components: pagination, breadcrumbs, permission menus, formatted tables."
  ],

  practiceQuestions: [
    mcq(
      "ct-q1",
      "Where should .tag files be placed so the container auto-discovers them without a TLD?",
      [
        "WEB-INF/lib/",
        "WEB-INF/tags/ (or a subdirectory)",
        "WEB-INF/classes/",
        "META-INF/tags/"
      ],
      "WEB-INF/tags/ (or a subdirectory)",
      "Tag files placed in WEB-INF/tags/ are auto-discovered by the container — no TLD required. Reference them with: <%@ taglib prefix='mylib' tagdir='/WEB-INF/tags' %>. Java-based tag libraries DO require a TLD file."
    ),
    mcq(
      "ct-q2",
      "Which method must be implemented in a Simple Tag handler to contain the tag's logic?",
      ["service()", "init()", "doTag()", "processTag()"],
      "doTag()",
      "SimpleTag defines a single method: doTag() throws JspException, IOException. It is called once per tag occurrence. getJspBody().invoke(null) includes the tag's body content if present. This replaces the multiple methods (doStartTag, doEndTag, etc.) of the Classic Tag API."
    ),
    coding(
      "ct-c1",
      "Create a Tag File 'WEB-INF/tags/card.tag' that accepts attributes: 'title' (required String) and 'footerText' (optional String, default 'No footer'). It renders a Bootstrap-like card div structure with the title in the header and the tag body as card content. Show how to use it in a JSP.",
`<!-- WEB-INF/tags/card.tag -->
<%-- TODO: declare tag attributes: title (required), footerText (optional) --%>
<%-- TODO: render card HTML structure with title, body (from tag body), footer --%>

<!-- Usage in JSP (show the taglib directive and two uses of the tag) -->`,
`<!-- WEB-INF/tags/card.tag -->
<%@ tag description="Bootstrap-style card component" pageEncoding="UTF-8" %>
<%@ attribute name="title"      required="true"  type="java.lang.String" %>
<%@ attribute name="footerText" required="false" type="java.lang.String" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<c:if test="\${empty footerText}">
  <c:set var="footerText" value="No footer" />
</c:if>
<div class="card">
  <div class="card-header"><h3>\${title}</h3></div>
  <div class="card-body">
    <jsp:doBody />
  </div>
  <div class="card-footer"><small>\${footerText}</small></div>
</div>

<!-- Usage in JSP: -->
<!-- <%@ taglib prefix="ui" tagdir="/WEB-INF/tags" %> -->
<!-- <ui:card title="User Profile" footerText="Last updated today"> -->
<!--   <p>Name: \${user.name}</p> -->
<!--   <p>Email: \${user.email}</p> -->
<!-- </ui:card> -->
<!-- <ui:card title="Statistics"> -->
<!--   <p>Total orders: \${orderCount}</p> -->
<!-- </ui:card> -->`
    )
  ]
};

// ─────────────────────────────────────────────
// 9. Cookies
// ─────────────────────────────────────────────
const TOPIC_SM_COOKIES = {
  id: "sm-cookies",
  title: "Cookies",
  courseId: "java-advanced",
  section: "session-mgmt",
  prev: "custom-tags",
  next: "http-session",

  introduction:
    "HTTP is stateless — each request is independent. Cookies are the primary mechanism browsers use to maintain state across requests. A server sends a Set-Cookie header; the browser stores the cookie and sends it back on every subsequent request to the same domain/path. " +
    "Cookies have key security attributes: HttpOnly (prevents JavaScript access — blocks cookie theft via XSS), Secure (sent over HTTPS only), and SameSite (controls cross-site request behavior — CSRF protection). " +
    "In Java Servlet API, Cookie objects are created and added to the response, then read from the request on future calls. " +
    "Understanding cookie attributes, lifetime (session vs persistent), and security implications is essential for building secure web applications.",

  realWorldAnalogy: {
    title: "Loyalty Card in Your Wallet",
    body:
      "A cookie is like a loyalty card that a shop hands you on your first visit. You keep it in your wallet, and every time you return, you show the card at the door so the shop knows who you are. " +
      "A session cookie is like a temporary wristband — it disappears when you leave (browser closed). A persistent cookie is a durable loyalty card with an expiration date. " +
      "HttpOnly is like a card that only the shop's checkout system can read — not the display staff (JavaScript). " +
      "Secure is like a card that's only valid at the secured VIP entrance (HTTPS). SameSite prevents someone else's website from sneaking your card into their requests."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Creating and Reading Cookies in Servlet API",
      explanation:
        "Create: new Cookie(name, value), set attributes, response.addCookie(cookie). " +
        "Read: request.getCookies() returns Cookie[] (null if no cookies). Iterate to find by name. " +
        "Max-Age: setMaxAge(seconds) — 0 deletes the cookie, negative = session cookie (default), positive = persistent cookie. " +
        "Scope: setPath('/') applies to entire domain. setDomain('.example.com') for subdomains.",
      code:
`// CREATING a cookie (in a Servlet)
@WebServlet("/login")
public class LoginServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws IOException, ServletException {
        String username = req.getParameter("username");

        // Create a persistent cookie lasting 7 days
        Cookie userCookie = new Cookie("username", username);
        userCookie.setMaxAge(7 * 24 * 60 * 60); // 7 days in seconds
        userCookie.setPath("/");                  // valid for entire app
        userCookie.setHttpOnly(true);             // not accessible via JS
        userCookie.setSecure(true);               // HTTPS only
        res.addCookie(userCookie);

        res.sendRedirect(req.getContextPath() + "/dashboard");
    }
}

// READING cookies (in another Servlet or JSP)
Cookie[] cookies = req.getCookies();
String username = null;
if (cookies != null) {
    for (Cookie c : cookies) {
        if ("username".equals(c.getName())) {
            username = c.getValue();
            break;
        }
    }
}

// DELETING a cookie: set Max-Age to 0
Cookie deleteCookie = new Cookie("username", "");
deleteCookie.setMaxAge(0);
deleteCookie.setPath("/");
res.addCookie(deleteCookie);`
    },
    {
      step: 2,
      title: "Cookie Attributes: Security and Lifetime",
      explanation:
        "HttpOnly=true: cookie is inaccessible to JavaScript (document.cookie). This is the primary defense against XSS-based session theft. Always set for sensitive cookies. " +
        "Secure=true: cookie sent only over HTTPS. Prevents interception on insecure connections. " +
        "SameSite: Strict (never sent cross-site), Lax (sent on top-level navigations), None (always sent, requires Secure). Controls CSRF attack surface. " +
        "Domain and Path: limit scope. Max-Age vs Expires: Max-Age (seconds, preferred) vs Expires (absolute date). " +
        "Session cookie: Max-Age not set (or negative) — deleted when browser closes.",
      code:
`// Setting security attributes (Java Servlet API 4.0+)
Cookie sessionCookie = new Cookie("JSESSIONID", sessionId);
sessionCookie.setHttpOnly(true);   // Blocks XSS theft
sessionCookie.setSecure(true);     // HTTPS only

// SameSite is not directly in Servlet API — add via header manipulation:
res.setHeader("Set-Cookie",
    "JSESSIONID=" + sessionId +
    "; Path=/; HttpOnly; Secure; SameSite=Strict");

// Cookie lifetime examples:
Cookie persistent = new Cookie("rememberMe", "true");
persistent.setMaxAge(30 * 24 * 60 * 60); // 30 days — stored on disk

Cookie session = new Cookie("tempData", "xyz");
session.setMaxAge(-1); // Session cookie — deleted on browser close (default)

Cookie delete = new Cookie("oldCookie", "");
delete.setMaxAge(0);   // Delete immediately

// Cookie scope:
Cookie appWide  = new Cookie("theme", "dark");
appWide.setPath("/");                    // Valid for all paths in this app
appWide.setDomain(".example.com");       // Valid for all subdomains

Cookie apiOnly  = new Cookie("apiToken", "abc123");
apiOnly.setPath("/api");                 // Only sent to /api/* URLs`
    },
    {
      step: 3,
      title: "Cookie Security: XSS, CSRF, and Third-Party Cookies",
      explanation:
        "XSS (Cross-Site Scripting) cookie theft: without HttpOnly, malicious JS can steal session cookies via document.cookie. Defense: always HttpOnly on session/auth cookies. " +
        "CSRF (Cross-Site Request Forgery): attacker's page makes authenticated requests using victim's cookies. Defense: SameSite=Strict/Lax + CSRF tokens (hidden form field containing a random secret tied to the session). " +
        "Third-party cookies: set by a different domain (trackers, ad networks). Browsers increasingly block them (Chrome Privacy Sandbox, Firefox/Safari ITP). " +
        "Cookie size limit: ~4KB per cookie. Limit total cookies per domain (~20-50 depending on browser).",
      code:
`// CSRF token pattern combined with cookies
// 1. Generate CSRF token on login, store in session AND send in cookie
String csrfToken = java.util.UUID.randomUUID().toString();
req.getSession().setAttribute("csrfToken", csrfToken);
Cookie csrfCookie = new Cookie("XSRF-TOKEN", csrfToken);
csrfCookie.setPath("/");
csrfCookie.setSecure(true);
// NOTE: CSRF cookie must NOT be HttpOnly so JS can read it for AJAX requests
res.addCookie(csrfCookie);

// 2. In every state-changing form (POST), include CSRF token as hidden field:
// <input type="hidden" name="_csrf" value="\${sessionScope.csrfToken}" />

// 3. Servlet validates: session token must match submitted form token
String sessionToken = (String) req.getSession().getAttribute("csrfToken");
String formToken    = req.getParameter("_csrf");
if (sessionToken == null || !sessionToken.equals(formToken)) {
    res.sendError(HttpServletResponse.SC_FORBIDDEN, "CSRF token mismatch");
    return;
}
// Proceed with processing...

// Complete secure cookie setup for authentication:
// HttpOnly=true  → blocks XSS theft
// Secure=true    → HTTPS only
// SameSite=Strict → blocks CSRF
// Short Max-Age  → limits exposure window`
    }
  ],

  keyTakeaways: [
    "Cookies are sent via Set-Cookie header (server→browser) and Cookie header (browser→server) on every matching request.",
    "HttpOnly=true prevents JavaScript from reading the cookie — essential for session/auth cookies to prevent XSS theft.",
    "Secure=true ensures the cookie is only sent over HTTPS.",
    "SameSite=Strict/Lax reduces CSRF attack surface — modern apps should set this on all sensitive cookies.",
    "Max-Age=0 deletes a cookie; negative = session cookie (deleted on browser close); positive = persistent (stored on disk).",
    "Always combine CSRF tokens in hidden form fields with SameSite cookies for full CSRF protection."
  ],

  practiceQuestions: [
    mcq(
      "sm-ck-q1",
      "Which cookie attribute prevents JavaScript (document.cookie) from accessing the cookie value?",
      ["Secure", "SameSite=Strict", "HttpOnly", "Path=/"],
      "HttpOnly",
      "HttpOnly prevents client-side scripts from accessing the cookie. This is the primary defense against session hijacking via XSS. Secure ensures the cookie is only sent over HTTPS. SameSite controls cross-site request behavior (CSRF defense). HttpOnly and Secure together are the minimum for session cookies."
    ),
    mcq(
      "sm-ck-q2",
      "What does setting cookie.setMaxAge(0) do in the Servlet API?",
      [
        "Creates a session cookie that expires when the browser closes",
        "Sets the cookie to expire in 0 days (immediately)",
        "Instructs the browser to delete the cookie",
        "Makes the cookie permanent (never expires)"
      ],
      "Instructs the browser to delete the cookie",
      "setMaxAge(0) sends Max-Age=0 to the browser, which immediately deletes the stored cookie. setMaxAge(-1) (or not calling setMaxAge) creates a session cookie. A positive value sets the lifetime in seconds."
    ),
    coding(
      "sm-ck-c1",
      "Write a Servlet method that: (1) creates a 'preferences' cookie with value 'theme=dark' lasting 30 days, with HttpOnly and Secure flags, (2) also shows how to read that cookie back from a subsequent request, and (3) deletes the cookie.",
`public class PreferencesServlet extends HttpServlet {

    // TODO: doPost — create preferences cookie (30 days, HttpOnly, Secure)

    // TODO: doGet — read preferences cookie value

    // TODO: doDelete — delete preferences cookie
}`,
`public class PreferencesServlet extends HttpServlet {

    // Create a 30-day secure preferences cookie
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws IOException {
        Cookie pref = new Cookie("preferences", "theme=dark");
        pref.setMaxAge(30 * 24 * 60 * 60); // 30 days
        pref.setHttpOnly(true);
        pref.setSecure(true);
        pref.setPath("/");
        res.addCookie(pref);
        res.getWriter().write("Preferences saved.");
    }

    // Read the preferences cookie
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws IOException {
        String value = null;
        Cookie[] cookies = req.getCookies();
        if (cookies != null) {
            for (Cookie c : cookies) {
                if ("preferences".equals(c.getName())) {
                    value = c.getValue();
                    break;
                }
            }
        }
        res.getWriter().write("Preferences: " + (value != null ? value : "not set"));
    }

    // Delete the preferences cookie
    protected void doDelete(HttpServletRequest req, HttpServletResponse res)
            throws IOException {
        Cookie del = new Cookie("preferences", "");
        del.setMaxAge(0);
        del.setPath("/");
        res.addCookie(del);
        res.getWriter().write("Preferences deleted.");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 10. HttpSession
// ─────────────────────────────────────────────
const TOPIC_HTTP_SESSION = {
  id: "http-session",
  title: "HttpSession",
  courseId: "java-advanced",
  section: "session-mgmt",
  prev: "sm-cookies",
  next: "sm-url-rewriting",

  introduction:
    "HttpSession is the primary server-side mechanism for maintaining user state across multiple HTTP requests. The container creates a session object on the server and sends the session ID to the browser via a JSESSIONID cookie (or URL rewriting if cookies are disabled). " +
    "Session data (attributes) is stored on the server — only the session ID travels to the browser. This is more secure than storing data in cookies directly. " +
    "Key API: getSession(true/false), setAttribute/getAttribute/removeAttribute, invalidate(), setMaxInactiveInterval(), isNew(), getId(), getCreationTime(), getLastAccessedTime(). " +
    "For clustered/distributed applications, session objects must be serializable for replication across nodes.",

  realWorldAnalogy: {
    title: "Hotel Room Key Card",
    body:
      "An HttpSession is like a hotel room. When you check in (first request), the front desk (container) assigns you a room (session object on the server) and gives you a key card (JSESSIONID). " +
      "You can store your belongings in the room (setAttribute). Every time you swipe your key card (subsequent requests with JSESSIONID cookie), the hotel knows exactly which room is yours and what you left there. " +
      "Checkout (invalidate()) empties the room and deactivates your key card. If you leave your key card inactive for too long (maxInactiveInterval), the hotel automatically checks you out. " +
      "The key card (session ID) is just a reference — your valuables stay securely in the room (server)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Session Lifecycle: Create, Use, Invalidate",
      explanation:
        "getSession(true): returns existing session or creates a new one. getSession(false): returns existing session or null (never creates). getSession() same as getSession(true). " +
        "isNew(): true if the session was just created in this request (client hasn't received the JSESSIONID cookie yet). " +
        "getId(): returns the JSESSIONID string. " +
        "invalidate(): immediately invalidates the session — removes all attributes, session ID is no longer valid. Always call on logout. " +
        "After invalidate(), a new session can be created with getSession(true).",
      code:
`@WebServlet("/cart")
public class CartServlet extends HttpServlet {

    // Add item to cart (stored in session)
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws IOException, ServletException {
        // Get existing session or create a new one
        HttpSession session = req.getSession(true);

        if (session.isNew()) {
            System.out.println("New session created: " + session.getId());
        }

        // Retrieve or initialize the cart
        @SuppressWarnings("unchecked")
        java.util.List<String> cart =
            (java.util.List<String>) session.getAttribute("cart");
        if (cart == null) {
            cart = new java.util.ArrayList<>();
            session.setAttribute("cart", cart);
        }

        String item = req.getParameter("item");
        cart.add(item);
        // No need to re-setAttribute — cart is the same object reference

        res.sendRedirect(req.getContextPath() + "/cart");
    }

    // View cart
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws IOException, ServletException {
        // getSession(false) — don't create session just to view
        HttpSession session = req.getSession(false);
        if (session == null) {
            req.setAttribute("cart", java.util.Collections.emptyList());
        } else {
            req.setAttribute("cart", session.getAttribute("cart"));
        }
        req.getRequestDispatcher("/WEB-INF/views/cart.jsp").forward(req, res);
    }
}`
    },
    {
      step: 2,
      title: "Session Timeout and Metadata",
      explanation:
        "setMaxInactiveInterval(seconds): time of inactivity after which the container invalidates the session. Default is set in web.xml (<session-timeout> in minutes). " +
        "getCreationTime(): milliseconds since epoch when session was created. getLastAccessedTime(): last time a request used this session. " +
        "Session persistence: for clustered apps, session objects must implement java.io.Serializable so the container can replicate them across nodes or persist them to disk. " +
        "Session size: keep sessions lean — avoid storing large objects; prefer IDs and load data as needed.",
      code:
`// Session timeout and metadata
HttpSession session = req.getSession();

// Set inactivity timeout to 30 minutes
session.setMaxInactiveInterval(30 * 60);  // 1800 seconds

// Get timeout in seconds
int timeout = session.getMaxInactiveInterval();

// Metadata
long created      = session.getCreationTime();     // milliseconds epoch
long lastAccessed = session.getLastAccessedTime(); // milliseconds epoch
String id         = session.getId();               // JSESSIONID value

java.time.Instant createdAt = java.time.Instant.ofEpochMilli(created);

// web.xml timeout configuration (minutes):
// <session-config>
//     <session-timeout>30</session-timeout>
// </session-config>

// LOGOUT — always invalidate session on logout
@WebServlet("/logout")
public class LogoutServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws IOException {
        HttpSession session = req.getSession(false);
        if (session != null) {
            session.invalidate(); // destroys session + all attributes
        }
        // Also expire the JSESSIONID cookie
        Cookie jsid = new Cookie("JSESSIONID", "");
        jsid.setMaxAge(0);
        jsid.setPath(req.getContextPath());
        res.addCookie(jsid);
        res.sendRedirect(req.getContextPath() + "/login");
    }
}`
    },
    {
      step: 3,
      title: "Session-Based Shopping Cart — Complete Example",
      explanation:
        "A shopping cart is the canonical session use case: the cart lives in HttpSession, surviving multiple page visits until checkout or session expiry. " +
        "Best practices: use getSession(false) for read-only access to avoid creating unnecessary sessions; store minimal data (product IDs, quantities — not full product objects); use synchronized blocks or ConcurrentHashMap for thread safety if needed; always invalidate on logout; for clusters ensure Cart implements Serializable.",
      code:
`// Cart item — must be Serializable for clustered apps
public class CartItem implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private final int productId;
    private int quantity;
    private final String name;
    private final double price;

    public CartItem(int productId, String name, double price) {
        this.productId = productId; this.name = name;
        this.price = price; this.quantity = 1;
    }
    public void incrementQuantity() { quantity++; }
    public double getTotal()        { return price * quantity; }
    // getters...
    public int getProductId()  { return productId; }
    public int getQuantity()   { return quantity; }
    public String getName()    { return name; }
    public double getPrice()   { return price; }
}

// Cart Service — works with session
public class CartService {
    private static final String CART_KEY = "shoppingCart";

    @SuppressWarnings("unchecked")
    public static java.util.Map<Integer, CartItem> getCart(HttpServletRequest req) {
        HttpSession session = req.getSession(true);
        java.util.Map<Integer, CartItem> cart =
            (java.util.Map<Integer, CartItem>) session.getAttribute(CART_KEY);
        if (cart == null) {
            cart = new java.util.LinkedHashMap<>();
            session.setAttribute(CART_KEY, cart);
        }
        return cart;
    }

    public static void addItem(HttpServletRequest req, CartItem item) {
        java.util.Map<Integer, CartItem> cart = getCart(req);
        cart.merge(item.getProductId(), item,
            (existing, newItem) -> { existing.incrementQuantity(); return existing; });
    }

    public static double getTotal(HttpServletRequest req) {
        return getCart(req).values().stream()
            .mapToDouble(CartItem::getTotal).sum();
    }
}`
    },
  ],

  keyTakeaways: [
    "getSession(true) creates if absent; getSession(false) returns null if no session — use false for read-only operations.",
    "Session data is stored SERVER-SIDE; only the JSESSIONID (session ID) travels to the browser.",
    "Always call session.invalidate() on logout to destroy session data and prevent session fixation.",
    "setMaxInactiveInterval(seconds) controls inactivity timeout; default configured in web.xml <session-timeout>.",
    "isNew() is true when the session was just created in the current request.",
    "Session objects must implement Serializable for clustering/replication — keep them lean (store IDs, not large objects)."
  ],

  practiceQuestions: [
    mcq(
      "sm-hs-q1",
      "What is the difference between getSession(true) and getSession(false)?",
      [
        "getSession(true) always creates a new session; getSession(false) reuses an existing session",
        "getSession(true) returns existing session or creates a new one; getSession(false) returns existing session or null",
        "getSession(true) returns the session with all attributes; getSession(false) returns only the session ID",
        "There is no difference — both behave identically"
      ],
      "getSession(true) returns existing session or creates a new one; getSession(false) returns existing session or null",
      "getSession(false) is safer for read-only checks (e.g., 'is user logged in?') because it does not create a session if none exists — avoiding unnecessary server-side state for unauthenticated requests."
    ),
    mcq(
      "sm-hs-q2",
      "Why must objects stored in HttpSession implement Serializable in clustered environments?",
      [
        "Serializable is required by the Servlet specification for all session attributes",
        "The container needs to serialize session objects to replicate them across cluster nodes or persist them to disk",
        "Serializable enables the container to encrypt session data automatically",
        "It is optional — the container copies session objects using reflection"
      ],
      "The container needs to serialize session objects to replicate them across cluster nodes or persist them to disk",
      "In a cluster, the container replicates sessions across nodes so any node can handle any request. This requires serializing the session data to bytes for transmission. If session attributes don't implement Serializable, replication fails and sessions are lost on failover."
    ),
    coding(
      "sm-hs-c1",
      "Write a Servlet that implements a login/logout flow: doPost checks credentials (hardcode user='admin', pass='secret'), on success stores a 'loggedInUser' attribute in session and redirects to '/dashboard'; on failure, sets a request attribute 'error' and forwards back to the login JSP. Implement doGet for logout: invalidate session and redirect to '/login'.",
`@WebServlet("/login")
public class LoginServlet extends HttpServlet {

    // TODO: doPost — validate credentials, create session on success
    // TODO: doGet  — handle logout: invalidate session, redirect to /login
}`,
`@WebServlet("/login")
public class LoginServlet extends HttpServlet {

    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws IOException, ServletException {
        String username = req.getParameter("username");
        String password = req.getParameter("password");

        if ("admin".equals(username) && "secret".equals(password)) {
            // Always create a NEW session on login (prevent session fixation)
            HttpSession oldSession = req.getSession(false);
            if (oldSession != null) oldSession.invalidate();

            HttpSession session = req.getSession(true);
            session.setAttribute("loggedInUser", username);
            session.setMaxInactiveInterval(30 * 60); // 30 minutes
            res.sendRedirect(req.getContextPath() + "/dashboard");
        } else {
            req.setAttribute("error", "Invalid username or password.");
            req.getRequestDispatcher("/WEB-INF/views/login.jsp")
               .forward(req, res);
        }
    }

    // Logout handler — accessed via GET /login?action=logout or similar
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws IOException {
        HttpSession session = req.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        // Expire JSESSIONID cookie
        Cookie jsid = new Cookie("JSESSIONID", "");
        jsid.setMaxAge(0);
        jsid.setPath(req.getContextPath().isEmpty() ? "/" : req.getContextPath());
        res.addCookie(jsid);
        res.sendRedirect(req.getContextPath() + "/login");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 11. URL Rewriting
// ─────────────────────────────────────────────
const TOPIC_SM_URL_REWRITING = {
  id: "sm-url-rewriting",
  title: "URL Rewriting",
  courseId: "java-advanced",
  section: "session-mgmt",
  prev: "http-session",
  next: "hidden-form-fields",

  introduction:
    "URL rewriting is a session tracking fallback mechanism for environments where cookies are disabled. The JSESSIONID is appended to every URL as a path parameter: /cart;jsessionid=A1B2C3. " +
    "The Servlet API provides response.encodeURL(url) and response.encodeRedirectURL(url) — these methods automatically append the session ID to URLs when cookies are disabled, and return the URL unchanged when cookies work. " +
    "URL rewriting has serious security implications: session IDs in URLs appear in browser history, server logs, and Referer headers — leaking session information. " +
    "The session fixation attack — where an attacker pre-sets a known session ID — is particularly relevant when using URL rewriting.",

  realWorldAnalogy: {
    title: "Name Tag on Every Document",
    body:
      "Normally the receptionist (server) knows who you are because you show your ID badge (JSESSIONID cookie) at every visit. " +
      "But if you refuse to carry a badge (cookies disabled), the office resorts to writing your name tag on every document you carry: 'contract;employeeId=12345', 'invoice;employeeId=12345'. " +
      "This works, but now your identity is visible on every piece of paper — anyone who sees a document knows your ID. " +
      "URL rewriting is this fallback: it works but exposes the session ID in URLs, which is visible in logs, history, and to anyone the URL is shared with."
  },

  conceptSteps: [
    {
      step: 1,
      title: "How URL Rewriting Works and encodeURL()",
      explanation:
        "When cookies are disabled, the container appends ;jsessionid=<ID> to URLs as a path parameter (not a query parameter). " +
        "response.encodeURL(url): if the container determines cookies are not supported (first request from client, or client has cookies disabled), it appends the session ID. Otherwise returns the URL unchanged. " +
        "response.encodeRedirectURL(url): same logic but for use with sendRedirect(). " +
        "CRITICAL: every link, form action, and redirect in the application must use encodeURL to support cookie-disabled clients.",
      code:
`@WebServlet("/catalog")
public class CatalogServlet extends HttpServlet {
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws IOException, ServletException {
        HttpSession session = req.getSession(true);
        session.setAttribute("browserId", java.util.UUID.randomUUID().toString());

        // Always encode URLs — container decides whether to append jsessionid
        String cartUrl    = res.encodeURL(req.getContextPath() + "/cart");
        String checkoutUrl = res.encodeURL(req.getContextPath() + "/checkout");
        String redirectUrl = res.encodeRedirectURL(req.getContextPath() + "/home");

        req.setAttribute("cartUrl",     cartUrl);
        req.setAttribute("checkoutUrl", checkoutUrl);

        // If cookies ENABLED:  /myApp/cart
        // If cookies DISABLED: /myApp/cart;jsessionid=A1B2C3D4E5F6

        req.getRequestDispatcher("/WEB-INF/views/catalog.jsp")
           .forward(req, res);
    }
}

// In the JSP, use c:url (which calls encodeURL internally):
// <c:url value="/cart" var="cartLink" />
// <a href="\${cartLink}">View Cart</a>
// c:url automatically handles session encoding`
    },
    {
      step: 2,
      title: "Security Risks: Session ID in URL and Session Fixation",
      explanation:
        "URL-exposed session IDs are dangerous because: (1) they appear in browser history and bookmarks, (2) they are sent in Referer headers when clicking external links (leaking to third parties), (3) they appear in server access logs, (4) URLs are shared (email, social media) — sharing a URL shares the session. " +
        "Session fixation attack: attacker visits site, gets a session ID; tricks victim into using that same session ID (via URL: /login;jsessionid=ATTACKER_KNOWN_ID); victim logs in; attacker now has an authenticated session. " +
        "Defense: always create a new session upon successful login (invalidate old session first).",
      code:
`// SESSION FIXATION ATTACK — what NOT to do:
// Attacker knows session ID: /login;jsessionid=FIXED_KNOWN_ID
// Victim clicks the link, logs in with that session
// Attacker uses the same session ID — now authenticated!

// DEFENSE: always create new session after login
protected void doPost(HttpServletRequest req, HttpServletResponse res)
        throws IOException, ServletException {
    String username = req.getParameter("username");
    boolean valid   = authService.authenticate(username, req.getParameter("password"));

    if (valid) {
        // Get the old session (which may have been fixed by attacker)
        HttpSession oldSession = req.getSession(false);
        java.util.Map<String, Object> attrs = new java.util.HashMap<>();
        if (oldSession != null) {
            // Copy any needed pre-login attributes
            java.util.Enumeration<String> names = oldSession.getAttributeNames();
            while (names.hasMoreElements()) {
                String name = names.nextElement();
                attrs.put(name, oldSession.getAttribute(name));
            }
            oldSession.invalidate(); // DESTROY the potentially fixed session
        }

        // Create brand new session with new ID
        HttpSession newSession = req.getSession(true);
        newSession.setAttribute("loggedInUser", username);
        attrs.forEach(newSession::setAttribute); // restore pre-login data
        res.sendRedirect(res.encodeRedirectURL(req.getContextPath() + "/dashboard"));
    }
}`
    },
    {
      step: 3,
      title: "When to Use URL Rewriting and Alternatives",
      explanation:
        "Use URL rewriting when you must support clients that cannot or will not accept cookies (some enterprise proxies, certain mobile browsers in restricted modes, regulatory requirements). " +
        "Always encode ALL links using response.encodeURL() or c:url (JSTL) — missing even one link breaks session tracking for cookie-disabled clients. " +
        "Modern alternative: since most browsers support cookies, prefer: (1) Secure HttpOnly cookies for sessions, (2) JWT tokens in Authorization headers (stateless REST APIs), (3) Flash messages via session with redirect (PRG pattern). " +
        "URL rewriting is not recommended for new applications due to security implications.",
      code:
`// JSTL c:url automatically encodes URLs (preferred over raw encodeURL in JSPs)
// catalog.jsp
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<nav>
  <%-- c:url calls response.encodeURL() internally --%>
  <c:url value="/catalog"  var="catalogUrl" />
  <c:url value="/cart"     var="cartUrl" />
  <c:url value="/checkout" var="checkoutUrl">
    <c:param name="step" value="1" />
  </c:url>

  <a href="\${catalogUrl}">Catalog</a>
  <a href="\${cartUrl}">Cart</a>
  <a href="\${checkoutUrl}">Checkout</a>
</nav>

// Session tracking mode configuration (web.xml — disable URL rewriting):
// <session-config>
//   <tracking-mode>COOKIE</tracking-mode>   <!-- COOKIE only, no URL rewriting -->
//   <session-timeout>30</session-timeout>
// </session-config>

// Servlet 3.0+ annotation:
// @SessionTrackingMode in ServletContext.setSessionTrackingModes()`
    }
  ],

  keyTakeaways: [
    "URL rewriting appends ;jsessionid=<ID> to URLs as a fallback when cookies are disabled.",
    "Always use response.encodeURL() for links and response.encodeRedirectURL() for redirects — the container adds the session ID only when needed.",
    "c:url JSTL tag calls encodeURL internally — preferred approach in JSPs.",
    "Session IDs in URLs are a security risk: browser history, server logs, Referer header leakage, URL sharing.",
    "Session fixation attack defense: always invalidate the existing session and create a new one upon successful login.",
    "Modern apps should restrict session tracking to COOKIE mode only in web.xml <tracking-mode>COOKIE</tracking-mode>."
  ],

  practiceQuestions: [
    mcq(
      "sm-url-q1",
      "What does response.encodeURL('/checkout') return when the client has cookies ENABLED?",
      [
        "Always returns '/checkout;jsessionid=<current-session-id>'",
        "Returns '/checkout' unchanged, since cookies are working",
        "Returns null — encodeURL is only for cookie-disabled clients",
        "Throws an IllegalStateException if no session exists"
      ],
      "Returns '/checkout' unchanged, since cookies are working",
      "encodeURL() is smart — it checks whether the client supports cookies. If cookies are enabled (the client already sent back the JSESSIONID cookie), it returns the URL unchanged. Only when cookies are disabled does it append ;jsessionid=<ID>."
    ),
    mcq(
      "sm-url-q2",
      "Which attack is directly enabled when session IDs are exposed in URLs?",
      ["SQL injection", "Session fixation", "Buffer overflow", "Man-in-the-middle via TLS stripping"],
      "Session fixation",
      "Session fixation: an attacker crafts a URL with a known session ID (e.g., /login;jsessionid=KNOWN_ID), tricks a victim into using it, and the victim logs in under that session — giving the attacker an authenticated session. Defense: always invalidate and create a new session on login."
    ),
    coding(
      "sm-url-c1",
      "Write a JSP navigation bar that uses c:url to properly encode all three links: '/home', '/products', '/cart'. Also write the web.xml snippet that restricts session tracking to COOKIE mode only (preventing URL rewriting).",
`<%-- navbar.jsp --%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<nav>
  <%-- TODO: create encoded URLs for /home, /products, /cart --%>
  <%-- TODO: render anchor tags using those URLs --%>
</nav>

<!-- web.xml: restrict to cookie-only session tracking -->
<!-- TODO: session-config snippet -->`,
`<%-- navbar.jsp --%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<c:url value="/home"     var="homeUrl" />
<c:url value="/products" var="productsUrl" />
<c:url value="/cart"     var="cartUrl" />
<nav>
  <a href="\${homeUrl}">Home</a>
  <a href="\${productsUrl}">Products</a>
  <a href="\${cartUrl}">Cart</a>
</nav>

<!-- web.xml: restrict to cookie-only session tracking -->
<session-config>
  <session-timeout>30</session-timeout>
  <tracking-mode>COOKIE</tracking-mode>
</session-config>`
    )
  ]
};

// ─────────────────────────────────────────────
// 12. Hidden Form Fields
// ─────────────────────────────────────────────
const TOPIC_HIDDEN_FORM_FIELDS = {
  id: "hidden-form-fields",
  title: "Hidden Fields",
  courseId: "java-advanced",
  section: "session-mgmt",
  prev: "sm-url-rewriting",
  next: "mvc-pattern",

  introduction:
    "Hidden form fields are HTML input elements of type='hidden' that are submitted with a form but not displayed to the user. They are used to carry state across HTTP requests — particularly in multi-step form flows (wizards) where a Servlet processes each step. " +
    "The key limitation is security: hidden fields ARE visible in the page source and can be tampered with by any user — they should never be trusted for security decisions without server-side validation. " +
    "Hidden fields work without cookies and without sessions, making them useful for stateless state propagation. " +
    "They are also the standard mechanism for CSRF tokens — a random secret that binds a form submission to a legitimate user session.",

  realWorldAnalogy: {
    title: "Sealed Envelope Passed Between Desks",
    body:
      "Hidden fields are like notes that get slipped into a sealed envelope and passed from one office desk (page) to the next. The user doesn't see the note, but anyone who opens the envelope can read it — so it's not truly secret. " +
      "In a multi-step checkout process, each page passes the previous steps' data forward in hidden fields: step 1 collects shipping address, embeds it in hidden fields on step 2's form, which adds payment info and embeds both in step 3's hidden fields, and finally the confirmation step has everything. " +
      "The CSRF token is a special kind of hidden field — a random secret written on the envelope that the receiving desk (server) uses to verify the envelope came from the legitimate office, not from an impersonator."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Basic Hidden Field Usage — Multi-Step Wizard",
      explanation:
        "A hidden field is <input type='hidden' name='key' value='value'>. It is submitted with the form's POST data and read via request.getParameter('key'). " +
        "It is NOT visible in the browser UI but IS visible in 'View Page Source' — users can see and modify it with browser developer tools. " +
        "Multi-step wizard pattern: each step form includes all previously collected data in hidden fields, plus the new fields for the current step. The final step Servlet has all data.",
      code:
`<!-- Step 1: Collect shipping address, submit to /checkout/step2 -->
<form method="post" action="/checkout/step2">
  <label>Full Name: <input type="text" name="fullName" required /></label>
  <label>Address:   <input type="text" name="address"  required /></label>
  <button type="submit">Next: Payment</button>
</form>

<!-- Step 2 JSP: include step-1 data as hidden fields -->
<!-- (Servlet set request attributes from step-1 params) -->
<form method="post" action="/checkout/step3">
  <!-- Carry forward step-1 data (user can modify these in page source!) -->
  <input type="hidden" name="fullName" value="\${param.fullName}" />
  <input type="hidden" name="address"  value="\${param.address}" />

  <!-- Step 2 new fields -->
  <label>Card Number: <input type="text" name="cardNumber" required /></label>
  <label>CVV: <input type="password" name="cvv" required /></label>
  <button type="submit">Review Order</button>
</form>

// Servlet reading hidden field:
String fullName = req.getParameter("fullName");
String address  = req.getParameter("address");
// ALWAYS validate and sanitize — users can modify these values!`
    },
    {
      step: 2,
      title: "CSRF Token as Hidden Field",
      explanation:
        "A CSRF (Cross-Site Request Forgery) token is a random value generated per-session, stored in the session, and embedded as a hidden field in every state-changing form. " +
        "When the form is submitted, the server verifies the submitted token matches the session token. An attacker's page cannot know the token, so their forged request is rejected. " +
        "Implementation: generate token on login, store in session, embed in forms, validate on POST. " +
        "This is a key security pattern that every Java web developer must know.",
      code:
`// 1. Generate CSRF token on session creation (e.g., in login servlet)
String csrfToken = java.util.UUID.randomUUID().toString();
req.getSession().setAttribute("csrfToken", csrfToken);

// 2. Embed in every state-changing form (JSP):
<form method="post" action="/transfer">
  <input type="hidden" name="_csrf" value="\${sessionScope.csrfToken}" />
  <label>Amount: <input type="number" name="amount" /></label>
  <label>To Account: <input type="text" name="toAccount" /></label>
  <button type="submit">Transfer</button>
</form>

// 3. Validate in every POST Servlet:
@WebServlet("/transfer")
public class TransferServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws IOException, ServletException {
        // Validate CSRF token
        String sessionToken  = (String) req.getSession(false) != null
            ? (String) req.getSession(false).getAttribute("csrfToken") : null;
        String submittedToken = req.getParameter("_csrf");

        if (sessionToken == null || !sessionToken.equals(submittedToken)) {
            res.sendError(HttpServletResponse.SC_FORBIDDEN, "CSRF token invalid");
            return;
        }

        // Safe to process — token matched
        String amount    = req.getParameter("amount");
        String toAccount = req.getParameter("toAccount");
        transferService.execute(amount, toAccount);
        res.sendRedirect(req.getContextPath() + "/transfer/success");
    }
}`
    },
    {
      step: 3,
      title: "Hidden Fields vs HttpSession — When to Use Each",
      explanation:
        "Hidden fields: stateless (no server memory), work without cookies, visible and tamperable, limited size (~2KB URL limit for GET, larger for POST), lost on browser back navigation. " +
        "HttpSession: server-side (secure from tampering), persists across any number of requests, survives navigation, uses server memory, requires cookies or URL rewriting. " +
        "Use hidden fields for: CSRF tokens (must be per-request), simple wizard flows with trusted data (product IDs — not prices), stateless REST-like flows. " +
        "Use HttpSession for: login state, shopping cart, user preferences, any sensitive data that must not be tamperable.",
      code:
`// COMPARISON: same shopping cart data stored two ways

// 1. HIDDEN FIELDS approach (in a multi-step checkout)
// Step 1 form submits productId. Step 2 form carries it forward:
<input type="hidden" name="productId" value="42" />
// Risk: user changes productId to 999 in browser tools — gets wrong item!
// Mitigation: always validate productId server-side (exists, user has access)

// 2. HttpSession approach (PREFERRED for cart)
// Servlet adds to cart:
HttpSession session = req.getSession(true);
List<CartItem> cart = (List<CartItem>) session.getAttribute("cart");
if (cart == null) { cart = new ArrayList<>(); session.setAttribute("cart", cart); }
cart.add(new CartItem(productId, name, price));
// Cart lives securely on server — user cannot tamper

// RULE OF THUMB:
// Data that changes server state (prices, quantities, account IDs) → HttpSession
// Data that identifies server-side state (order reference, CSRF token) → hidden fields + session validation
// Purely presentational (current wizard step number) → hidden fields are fine`
    }
  ],

  keyTakeaways: [
    "Hidden fields are visible in page source — never store sensitive or security-critical data in them without server-side validation.",
    "They work without cookies and add no server memory overhead — ideal for stateless multi-step flows.",
    "CSRF tokens as hidden fields (combined with session-stored secret) are a required security pattern for all state-changing forms.",
    "HttpSession is preferred over hidden fields for sensitive data (cart contents, user info) because it cannot be tampered with by the client.",
    "Always validate hidden field values server-side — treat them as untrusted user input.",
    "Multi-step wizard pattern: each step embeds all previous steps' data in hidden fields + adds its own new fields."
  ],

  practiceQuestions: [
    mcq(
      "sm-hf-q1",
      "Why are hidden form fields NOT secure for storing sensitive data like prices or user roles?",
      [
        "Hidden fields are encrypted but the encryption key is easily guessable",
        "They are visible in the page source and can be modified by the user with browser developer tools",
        "They are automatically stripped by the browser before being submitted",
        "They are only available in GET requests, not POST"
      ],
      "They are visible in the page source and can be modified by the user with browser developer tools",
      "Despite being 'hidden' from the visual UI, hidden fields are plain HTML in the page source. Any user can view them with Ctrl+U or browser developer tools and modify the values before form submission. Never trust hidden field data for security decisions without server-side validation."
    ),
    mcq(
      "sm-hf-q2",
      "What is the purpose of a CSRF token stored as a hidden form field?",
      [
        "To encrypt the form data before transmission",
        "To verify that the form was submitted from the legitimate application page, not a forged cross-site request",
        "To prevent SQL injection in form inputs",
        "To track which user submitted the form without using cookies"
      ],
      "To verify that the form was submitted from the legitimate application page, not a forged cross-site request",
      "A CSRF token is a random secret tied to the user's session. Because an attacker's page cannot read the victim's session (same-origin policy), it cannot include the correct token in a forged request. The server rejects requests with missing or mismatched tokens."
    ),
    coding(
      "sm-hf-c1",
      "Write a two-step registration JSP+Servlet flow: Step 1 (step1.jsp) collects 'username' and 'email'. On submit, RegisterStep1Servlet stores the data in session and forwards to step2.jsp. Step 2 (step2.jsp) shows username/email as read-only hidden fields and collects 'password'. On submit, RegisterStep2Servlet reads all three fields and prints a confirmation message.",
`// RegisterStep1Servlet.java
@WebServlet("/register/step1")
public class RegisterStep1Servlet extends HttpServlet {
    // TODO: doPost — validate, store username+email in session, forward to step2.jsp
}

// step2.jsp
// TODO: show username/email as hidden fields, collect password

// RegisterStep2Servlet.java
@WebServlet("/register/step2")
public class RegisterStep2Servlet extends HttpServlet {
    // TODO: doPost — read all three fields, print confirmation
}`,
`// RegisterStep1Servlet.java
@WebServlet("/register/step1")
public class RegisterStep1Servlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws IOException, ServletException {
        String username = req.getParameter("username");
        String email    = req.getParameter("email");
        if (username == null || username.isEmpty() ||
            email == null || email.isEmpty()) {
            req.setAttribute("error", "All fields are required.");
            req.getRequestDispatcher("/WEB-INF/views/step1.jsp").forward(req, res);
            return;
        }
        HttpSession session = req.getSession(true);
        session.setAttribute("reg_username", username);
        session.setAttribute("reg_email",    email);
        req.getRequestDispatcher("/WEB-INF/views/step2.jsp").forward(req, res);
    }
}

// step2.jsp
<%@ page contentType="text/html; charset=UTF-8" %>
<form method="post" action="/register/step2">
  <input type="hidden" name="username" value="\${sessionScope.reg_username}" />
  <input type="hidden" name="email"    value="\${sessionScope.reg_email}" />
  <p>Registering: \${sessionScope.reg_username} (\${sessionScope.reg_email})</p>
  <label>Password: <input type="password" name="password" required /></label>
  <button type="submit">Complete Registration</button>
</form>

// RegisterStep2Servlet.java
@WebServlet("/register/step2")
public class RegisterStep2Servlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws IOException, ServletException {
        HttpSession session = req.getSession(false);
        // Retrieve from session (not hidden fields — more secure)
        String username = session != null
            ? (String) session.getAttribute("reg_username") : null;
        String email    = session != null
            ? (String) session.getAttribute("reg_email") : null;
        String password = req.getParameter("password");
        if (username == null || email == null || password == null) {
            res.sendRedirect(req.getContextPath() + "/register");
            return;
        }
        if (session != null) { session.removeAttribute("reg_username");
                               session.removeAttribute("reg_email"); }
        res.getWriter().write(
            "Registered: " + username + " (" + email + ") — password set.");
    }
}`
    )
  ]
};

// ─── MVC Architecture ────────────────────────────────────────────────────────

const TOPIC_MVC_PATTERN = {
  id: "mvc-pattern",
  title: "Model View Controller Pattern",
  courseId: "java-advanced",
  section: "mvc-arch",
  prev: "hidden-form-fields",
  next: "mvc-flow",

  introduction:
    "The Model-View-Controller (MVC) pattern divides an application into three distinct responsibilities: the Model (business data and logic), the View (presentation/UI), and the Controller (handles requests, orchestrates Model and View). " +
    "In Java EE web applications, Servlets act as Controllers, JSPs act as Views, and plain Java classes (POJOs or JavaBeans) act as Models. " +
    "MVC eliminates the 'Servlet doing everything' and 'JSP with embedded Java' anti-patterns that were common in early J2EE code. " +
    "The key benefit: each layer can evolve independently — swap the JSP for a React frontend without touching Model or Controller logic.",

  realWorldAnalogy: {
    title: "Restaurant with Waiter, Chef, and Menu Board",
    body:
      "A restaurant naturally separates concerns: the waiter (Controller) takes your order and coordinates between you and the kitchen; the chef (Model) prepares the food using recipes and ingredients; the menu board and plating (View) presents the result to you. " +
      "You never talk directly to the chef, and the chef doesn't decide how the plate looks — those are separate responsibilities. " +
      "In MVC, the browser talks to the Servlet (waiter), which calls the business service (chef), and the result is rendered by a JSP (presentation).",
  },

  conceptSteps: [
    {
      step: 1,
      title: "The Three Layers and Their Responsibilities",
      explanation:
        "Model: Java classes (POJOs/JavaBeans/service classes) that hold data and business logic. They know nothing about HTTP or JSP. " +
        "View: JSP pages that render HTML using data placed in request/session scope. No business logic. " +
        "Controller: Servlet that receives the HTTP request, validates input, calls Model methods, places results in scope, and forwards to the appropriate View.",
      code:
`// Model — pure Java, no servlet/jsp imports
public class Product {
    private int id; private String name; private double price;
    // getters/setters
}

public class ProductService {
    public List<Product> getAll() { /* query DB */ return products; }
    public Product findById(int id) { /* query DB */ return product; }
}

// View — JSP fragment (no scriptlets, uses EL)
// products.jsp
<c:forEach var="p" items="\${products}">
    <tr><td>\${p.name}</td><td>\${p.price}</td></tr>
</c:forEach>

// Controller — Servlet
@WebServlet("/products")
public class ProductController extends HttpServlet {
    private ProductService svc = new ProductService();
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        List<Product> list = svc.getAll();          // call Model
        req.setAttribute("products", list);          // prepare for View
        req.getRequestDispatcher("/WEB-INF/products.jsp").forward(req, res);
    }
}`,
    },
    {
      step: 2,
      title: "Placing Views in WEB-INF",
      explanation:
        "JSPs placed under /WEB-INF/ cannot be accessed directly by a browser URL — they can only be reached via RequestDispatcher.forward(). " +
        "This enforces the constraint that all requests MUST go through a Controller, preventing users from bypassing business logic. " +
        "This is the standard MVC enforcement mechanism in Java EE web applications.",
      code:
`// Directory structure:
// src/main/webapp/
//   WEB-INF/
//     web.xml
//     views/
//       products.jsp    <- PROTECTED — only reachable via forward()
//       product-detail.jsp
//   index.jsp           <- PUBLIC — can be accessed directly

// Correct: forward to protected JSP
req.getRequestDispatcher("/WEB-INF/views/products.jsp").forward(req, res);

// Wrong: sendRedirect — browser makes new GET, loses request attributes
// res.sendRedirect("/WEB-INF/views/products.jsp"); // 404!`,
    },
    {
      step: 3,
      title: "Request Scope vs Session Scope for Model Data",
      explanation:
        "Request scope (req.setAttribute): data lives for one request-response cycle. Use for page-specific data like a list of products. " +
        "Session scope (req.getSession().setAttribute): data persists across multiple requests. Use for user-specific state like logged-in user info or shopping cart. " +
        "MVC best practice: use the narrowest scope that meets the need — request scope is preferred unless cross-request persistence is required.",
      code:
`@WebServlet("/product-detail")
public class ProductDetailController extends HttpServlet {
    private ProductService svc = new ProductService();
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        int id = Integer.parseInt(req.getParameter("id"));
        Product p = svc.findById(id);
        req.setAttribute("product", p);
        Cart cart = (Cart) req.getSession().getAttribute("cart");
        if (cart == null) {
            cart = new Cart();
            req.getSession().setAttribute("cart", cart);
        }
        req.getRequestDispatcher("/WEB-INF/views/product-detail.jsp").forward(req, res);
    }
}`,
    },
  ],

  keyTakeaways: [
    "MVC separates Model (data/logic), View (JSP/HTML), and Controller (Servlet).",
    "Controllers receive requests, call Model methods, set attributes, and forward to Views.",
    "JSPs placed under /WEB-INF/ are protected from direct browser access.",
    "Use request scope for per-request data; session scope only for cross-request state.",
    "The Model layer (POJOs/services) has no HTTP dependencies — it is reusable and testable.",
    "MVC eliminates scriptlet-heavy JSPs and servlet-does-everything anti-patterns.",
  ],

  practiceQuestions: [
    mcq(
      "mvc-pattern-q1",
      "In the MVC pattern for Java EE web apps, which component handles HTTP requests and orchestrates Model and View?",
      ["JSP", "JavaBean", "Servlet", "POJO service"],
      2,
      "The Servlet acts as the Controller — it receives the request, calls business logic (Model), and forwards to the JSP (View)."
    ),
    mcq(
      "mvc-pattern-q2",
      "Why are JSP views typically placed under /WEB-INF/?",
      [
        "To improve rendering performance",
        "To prevent direct browser access, forcing all requests through the Controller",
        "To allow JSP pre-compilation",
        "Because the Servlet container requires it for EL to work",
      ],
      1,
      "Files under /WEB-INF/ are inaccessible via direct URL — they can only be reached via RequestDispatcher.forward(), enforcing the MVC constraint."
    ),
    coding(
      "mvc-pattern-c1",
      "Create a ProductController Servlet that adds two sample products to request scope and forwards to /WEB-INF/products.jsp, plus the JSP that renders them in a table using c:forEach.",
      `@WebServlet("/products")
public class ProductController extends HttpServlet {
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        // TODO: create list, add 2 products, set attribute, forward
    }
}`,
      `@WebServlet("/products")
public class ProductController extends HttpServlet {
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        List<Product> list = Arrays.asList(
            new Product("Laptop", 999.99),
            new Product("Mouse", 29.99));
        req.setAttribute("products", list);
        req.getRequestDispatcher("/WEB-INF/products.jsp").forward(req, res);
    }
}
// products.jsp
// <c:forEach var="p" items="\${products}">
//   <tr><td>\${p.name}</td><td>\${p.price}</td></tr>
// </c:forEach>`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_MVC_FLOW = {
  id: "mvc-flow",
  title: "MVC Flow",
  courseId: "java-advanced",
  section: "mvc-arch",
  prev: "mvc-pattern",
  next: "mvc-servlet-jsp",

  introduction:
    "Understanding the request-response flow in an MVC web application is essential for debugging and designing correct applications. " +
    "A request travels: Browser → Web Container → Servlet (Controller) → Business Service (Model) → Database → back to Servlet → JSP (View) → HTML response to Browser. " +
    "The forward vs redirect decision at the end of a Controller is critical: forward preserves request attributes and keeps the same URL; redirect causes a new browser request and clears request scope. " +
    "The POST-Redirect-GET pattern prevents duplicate form submissions on browser refresh.",

  realWorldAnalogy: {
    title: "Package Delivery Assembly Line",
    body:
      "Think of the flow as a package moving through a delivery hub: the browser sends a package (request) to the front desk (web container). " +
      "The desk routes it to the right handler (Controller Servlet), which opens it, processes the contents (calls services, queries DB), and either hands it directly to the printer room (forward) or sends it back with a new address (redirect). " +
      "POST-Redirect-GET: after a form submit (POST), redirect to a GET URL, so refreshing the browser repeats a safe GET, not a form resubmit.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "The Complete Request-Response Flow",
      explanation:
        "1. Browser sends GET/POST. 2. Container matches URL to a Servlet. 3. Servlet.service() dispatches to doGet()/doPost(). 4. Servlet validates input, calls service/DAO. 5. Service returns data. 6. Servlet sets attributes. 7. Servlet forwards to JSP. 8. JSP renders HTML. 9. Response sent to browser.",
      code:
`@WebServlet("/users/*")
public class UserController extends HttpServlet {
    private UserService svc = new UserService();
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        String pathInfo = req.getPathInfo();
        int id = Integer.parseInt(pathInfo.substring(1));
        User user = svc.findById(id);
        if (user == null) { res.sendError(404); return; }
        req.setAttribute("user", user);
        req.getRequestDispatcher("/WEB-INF/views/user-detail.jsp").forward(req, res);
    }
}`,
    },
    {
      step: 2,
      title: "Forward vs Redirect",
      explanation:
        "forward(): server-side transfer, same request object, URL unchanged, attributes preserved. Use for rendering a view. " +
        "sendRedirect(): client-side 302, browser makes new GET, request attributes lost, URL changes. Use after POST (PRG pattern).",
      code:
`// FORWARD — URL unchanged, attributes preserved
req.setAttribute("data", someData);
req.getRequestDispatcher("/WEB-INF/views/result.jsp").forward(req, res);

// REDIRECT — new GET, attributes gone
res.sendRedirect(req.getContextPath() + "/result");

// POST-REDIRECT-GET
protected void doPost(HttpServletRequest req, HttpServletResponse res)
        throws ServletException, IOException {
    int orderId = orderService.create(req);
    res.sendRedirect(req.getContextPath() + "/orders/" + orderId);
}`,
    },
    {
      step: 3,
      title: "Centralized Error Handling",
      explanation:
        "Configure error pages in web.xml for HTTP status codes and exception types. The container invokes the error page with special request attributes. " +
        "In Controllers, use sendError() for HTTP errors and try-catch for unexpected exceptions.",
      code:
`// web.xml
<error-page>
    <error-code>404</error-code>
    <location>/WEB-INF/views/errors/404.jsp</location>
</error-page>
<error-page>
    <error-code>500</error-code>
    <location>/WEB-INF/views/errors/500.jsp</location>
</error-page>

// Controller
protected void doGet(HttpServletRequest req, HttpServletResponse res)
        throws ServletException, IOException {
    try {
        int id = Integer.parseInt(req.getParameter("id"));
        Product p = svc.findById(id);
        if (p == null) { res.sendError(404); return; }
        req.setAttribute("product", p);
        req.getRequestDispatcher("/WEB-INF/views/product.jsp").forward(req, res);
    } catch (NumberFormatException e) {
        res.sendError(400, "Invalid id");
    }
}`,
    },
  ],

  keyTakeaways: [
    "MVC flow: Browser → Container → Controller Servlet → Service/Model → DB → JSP View → Browser.",
    "forward() is server-side: URL unchanged, request attributes preserved — use for rendering views.",
    "sendRedirect() is client-side (302): browser makes a new GET, attributes lost — use after POST.",
    "POST-Redirect-GET prevents duplicate form submissions on browser refresh.",
    "Use sendError() for HTTP errors; configure web.xml error pages for centralized handling.",
    "All data passed to JSPs must be set as request or session attributes before forwarding.",
  ],

  practiceQuestions: [
    mcq(
      "mvc-flow-q1",
      "After a successful form POST (creating a new resource), what is the recommended approach?",
      [
        "Forward to a confirmation JSP with request attributes",
        "Send a redirect to a GET URL (POST-Redirect-GET)",
        "Write the response directly in the Servlet",
        "Use session attributes to pass data to the JSP",
      ],
      1,
      "POST-Redirect-GET prevents duplicate submission on browser refresh — the browser replays a safe GET, not the form POST."
    ),
    mcq(
      "mvc-flow-q2",
      "Which statement about RequestDispatcher.forward() is TRUE?",
      [
        "The browser makes a new HTTP request",
        "The URL in the browser address bar changes",
        "Request attributes set before forward() are available in the JSP",
        "It works exactly like sendRedirect()",
      ],
      2,
      "forward() is a server-side transfer — the same request object (with all its attributes) is passed to the target JSP."
    ),
    coding(
      "mvc-flow-c1",
      "Implement a LoginController: doPost validates username/password (accept 'admin'/'pass123'), stores username in session on success and redirects to /dashboard, or sets an error attribute and forwards to /WEB-INF/login.jsp on failure.",
      `@WebServlet("/login")
public class LoginController extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        // TODO: validate, redirect on success, forward on failure
    }
}`,
      `@WebServlet("/login")
public class LoginController extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        String u = req.getParameter("username");
        String p = req.getParameter("password");
        if ("admin".equals(u) && "pass123".equals(p)) {
            req.getSession().setAttribute("loggedInUser", u);
            res.sendRedirect(req.getContextPath() + "/dashboard");
        } else {
            req.setAttribute("error", "Invalid credentials");
            req.getRequestDispatcher("/WEB-INF/login.jsp").forward(req, res);
        }
    }
}`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

const TOPIC_MVC_SERVLET_JSP = {
  id: "mvc-servlet-jsp",
  title: "MVC with Servlet and JSP",
  courseId: "java-advanced",
  section: "mvc-arch",
  prev: "mvc-flow",
  next: "bean-properties",

  introduction:
    "Combining Servlets and JSPs in the MVC pattern is the foundation of classic Java EE web development and directly underpins frameworks like Spring MVC. " +
    "The Servlet acts as the Controller, processing requests and delegating to service classes, then forwarding to JSPs for rendering. " +
    "JSPs use EL and JSTL to display model data without scriptlets. " +
    "This architecture scales to large applications by keeping each layer focused: Servlets handle routing, POJOs handle business logic, JSPs handle presentation.",

  realWorldAnalogy: {
    title: "Editorial Team: Editor, Writer, and Designer",
    body:
      "Publishing a magazine involves an editor (Controller Servlet) who receives article requests, assigns them to writers (Service/Model), and hands completed content to a layout designer (JSP View). " +
      "The editor coordinates but doesn't write or design; the writer does the research; the designer does the presentation. " +
      "In MVC: the Servlet coordinates, the service layer does business work, the JSP does HTML rendering.",
  },

  conceptSteps: [
    {
      step: 1,
      title: "Complete CRUD MVC Structure",
      explanation:
        "A full MVC CRUD example requires: Model (POJO + service), Controller (Servlet handling list/detail/create/delete), Views (JSPs in WEB-INF). " +
        "Use URL path dispatching: GET /items → list, GET /items/new → form, POST /items → create+redirect, GET /items/42 → detail.",
      code:
`@WebServlet("/items/*")
public class ItemController extends HttpServlet {
    private ItemService svc = new ItemService();
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        String path = req.getPathInfo();
        if (path == null || path.equals("/")) {
            req.setAttribute("items", svc.getAll());
            forward(req, res, "list");
        } else if (path.equals("/new")) {
            forward(req, res, "form");
        } else {
            req.setAttribute("item", svc.findById(Integer.parseInt(path.substring(1))));
            forward(req, res, "detail");
        }
    }
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        svc.create(req.getParameter("name"));
        res.sendRedirect(req.getContextPath() + "/items");
    }
    private void forward(HttpServletRequest req, HttpServletResponse res, String view)
            throws ServletException, IOException {
        req.getRequestDispatcher("/WEB-INF/views/items/" + view + ".jsp").forward(req, res);
    }
}`,
    },
    {
      step: 2,
      title: "JSP Views Using EL and JSTL (No Scriptlets)",
      explanation:
        "JSP views in MVC never use scriptlets (<% %>). All dynamic content uses EL expressions (${...}) and JSTL. " +
        "c:forEach iterates collections; c:if/c:choose handle conditionals; c:url encodes URLs; c:out escapes output safely.",
      code:
`<%-- /WEB-INF/views/items/list.jsp --%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<c:choose>
  <c:when test="\${empty items}"><p>No items.</p></c:when>
  <c:otherwise>
    <ul>
      <c:forEach var="item" items="\${items}">
        <li>
          <a href="<c:url value='/items/\${item.id}'/>">
            <c:out value="\${item.name}"/>
          </a>
        </li>
      </c:forEach>
    </ul>
  </c:otherwise>
</c:choose>
<a href="<c:url value='/items/new'/>">Add Item</a>`,
    },
    {
      step: 3,
      title: "Validation and Error Re-display",
      explanation:
        "Validation belongs in the Controller. On failure: set error attributes and forward back to the form JSP (preserving input). On success: redirect (PRG). " +
        "The form JSP uses EL to display errors and re-populate fields.",
      code:
`// Controller validation
protected void doPost(HttpServletRequest req, HttpServletResponse res)
        throws ServletException, IOException {
    String name = req.getParameter("name");
    List<String> errors = new ArrayList<>();
    if (name == null || name.trim().isEmpty()) errors.add("Name is required");
    if (!errors.isEmpty()) {
        req.setAttribute("errors", errors);
        req.setAttribute("name", name);
        req.getRequestDispatcher("/WEB-INF/views/items/form.jsp").forward(req, res);
        return;
    }
    svc.create(name.trim());
    res.sendRedirect(req.getContextPath() + "/items");
}

<%-- form.jsp error display --%>
<c:forEach var="e" items="\${errors}"><p>\${e}</p></c:forEach>
<input type="text" name="name" value="<c:out value='\${name}'/>"/>`,
    },
  ],

  keyTakeaways: [
    "Servlets act as Controllers: receive requests, call services, set attributes, forward to JSPs.",
    "JSPs act as Views: render HTML using EL and JSTL only — never scriptlets.",
    "Service/POJO classes act as Models: pure Java with no HTTP dependencies.",
    "Use forward() for rendering views; sendRedirect() after POST (PRG pattern).",
    "Validation logic lives in the Controller; errors are passed as request attributes.",
    "This Servlet+JSP MVC pattern is the foundation that Spring MVC builds on.",
  ],

  practiceQuestions: [
    mcq(
      "mvc-servlet-jsp-q1",
      "In a Servlet+JSP MVC application, where should input validation logic reside?",
      ["In the JSP using scriptlets", "In the Servlet (Controller)", "In the POJO Model class", "In web.xml filters"],
      1,
      "The Controller (Servlet) validates input before calling Model methods."
    ),
    mcq(
      "mvc-servlet-jsp-q2",
      "Which approach correctly re-displays a form with validation errors in MVC?",
      [
        "sendRedirect() to the form URL",
        "forward() to the form JSP with error attributes set on the request",
        "Write error HTML directly to the response",
        "Use session to pass errors then redirect",
      ],
      1,
      "forward() preserves request attributes (errors + original input) so the JSP can display them without a new request."
    ),
    coding(
      "mvc-servlet-jsp-c1",
      "Build a TodoController Servlet: GET lists todos (static list in request scope, forward to list.jsp), POST adds a new todo from 'task' parameter and redirects to GET. Show the list.jsp using c:forEach.",
      `@WebServlet("/todos")
public class TodoController extends HttpServlet {
    private static List<String> todos = new ArrayList<>();
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        // TODO
    }
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        // TODO
    }
}`,
      `@WebServlet("/todos")
public class TodoController extends HttpServlet {
    private static List<String> todos = new ArrayList<>(
        Arrays.asList("Learn Servlets", "Learn JSP"));
    protected void doGet(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        req.setAttribute("todos", new ArrayList<>(todos));
        req.getRequestDispatcher("/WEB-INF/views/list.jsp").forward(req, res);
    }
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        String task = req.getParameter("task");
        if (task != null && !task.trim().isEmpty()) todos.add(task.trim());
        res.sendRedirect(req.getContextPath() + "/todos");
    }
}
// list.jsp: <c:forEach var="t" items="\${todos}"><li>\${t}</li></c:forEach>`
    ),
  ],
};

// ─── Export ───────────────────────────────────────────────────────────────────

export const ADV_JAVA_PART3 = {
  "java-advanced::jsp::jsp-lifecycle":               TOPIC_JSP_LIFECYCLE,
  "java-advanced::jsp::jsp-directives":              TOPIC_JSP_DIRECTIVES,
  "java-advanced::jsp::jsp-scripting":               TOPIC_JSP_SCRIPTING,
  "java-advanced::jsp::jsp-implicit":                TOPIC_JSP_IMPLICIT,
  "java-advanced::jsp::jsp-actions":                 TOPIC_JSP_ACTIONS,
  "java-advanced::jsp::expression-lang":             TOPIC_EXPRESSION_LANG,
  "java-advanced::jsp::jstl":                        TOPIC_JSTL,
  "java-advanced::jsp::custom-tags":                 TOPIC_CUSTOM_TAGS,
  "java-advanced::session-mgmt::sm-cookies":         TOPIC_SM_COOKIES,
  "java-advanced::session-mgmt::http-session":       TOPIC_HTTP_SESSION,
  "java-advanced::session-mgmt::sm-url-rewriting":   TOPIC_SM_URL_REWRITING,
  "java-advanced::session-mgmt::hidden-form-fields": TOPIC_HIDDEN_FORM_FIELDS,
  "java-advanced::mvc-arch::mvc-pattern":            TOPIC_MVC_PATTERN,
  "java-advanced::mvc-arch::mvc-flow":               TOPIC_MVC_FLOW,
  "java-advanced::mvc-arch::mvc-servlet-jsp":        TOPIC_MVC_SERVLET_JSP,
};
