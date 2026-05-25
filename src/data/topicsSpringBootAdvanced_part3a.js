// topicsSpringBootAdvanced_part3a.js — Spring Boot Advanced: Sections 8–10
const mcq = (id, q, opts, ans, exp) => ({ type: "mcq", id, question: q, options: opts, answer: ans, explanation: exp });
const coding = (id, q, starter, solution) => ({ type: "coding", id, question: q, starterCode: starter, sampleSolution: solution });

// ─────────────────────────────────────────────
// SECTION 8 — sba-monitoring
// ─────────────────────────────────────────────

// 1. Actuator
// ─────────────────────────────────────────────
const TOPIC_ACTUATOR = {
  id: "actuator",
  title: "Spring Boot Actuator",
  courseId: "spring-boot-advanced",
  section: "sba-monitoring",
  prev: "thread-pooling",
  next: "prometheus",

  introduction:
    "Spring Boot Actuator adds production-ready operational endpoints to any Spring Boot application with a single dependency. " +
    "Once on the classpath it exposes HTTP (and JMX) endpoints such as `/actuator/health`, `/actuator/metrics`, `/actuator/info`, " +
    "`/actuator/env`, `/actuator/loggers`, and dozens more. " +
    "By default only `/actuator/health` and `/actuator/info` are exposed over HTTP; you control exposure through `management.endpoints.web.exposure.include` in `application.properties`. " +
    "Actuator integrates tightly with Micrometer so every metric (counters, gauges, timers, histograms) is vendor-neutral and can be shipped to Prometheus, Datadog, Graphite, or any other supported registry. " +
    "You can extend Actuator's built-in health check with custom `HealthIndicator` beans, and populate the `/actuator/info` endpoint with arbitrary metadata via `InfoContributor` beans, " +
    "making it an indispensable tool for live diagnostics, SLA monitoring, and on-call dashboards.",

  realWorldAnalogy: {
    title: "Aircraft Cockpit Instrument Panel",
    body:
      "Think of your running Spring Boot application as an aircraft in flight. " +
      "Without Actuator you are flying blind — no altimeter, no fuel gauge, no warning lights. " +
      "Actuator is the full instrument panel: `/actuator/health` is the master warning light (green means all systems go), " +
      "`/actuator/metrics` shows engine RPM and fuel consumption (CPU, heap, HTTP latency), " +
      "and `/actuator/loggers` lets ground control (your DevOps team) adjust log verbosity mid-flight without rebooting. " +
      "Custom `HealthIndicator` beans are specialist sensors you wire in — a database connectivity probe, a third-party API ping — " +
      "that roll up into the master health status so the airline (ops team) sees a single traffic-light indicator."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Add the dependency and expose endpoints",
      explanation:
        "Add `spring-boot-starter-actuator` to your build. " +
        "Then in `application.properties` set `management.endpoints.web.exposure.include=*` to expose all endpoints (restrict this in production to only the endpoints you need). " +
        "The `/actuator/health` endpoint returns a JSON payload with an overall `status` field; `/actuator/metrics` lists all registered metric names, " +
        "and `/actuator/metrics/{name}` returns measurements for that metric.",
      code:
`<!-- pom.xml -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>

# application.properties
management.endpoints.web.exposure.include=*
management.endpoint.health.show-details=always
management.endpoint.health.show-components=always

# Restrict the actuator port (optional but recommended for production)
management.server.port=8081`
    },
    {
      step: 2,
      title: "Custom HealthIndicator — add domain-specific health checks",
      explanation:
        "Implement the `HealthIndicator` interface (or extend `AbstractHealthIndicator`) to add your own check. " +
        "Return `Health.up()`, `Health.down()`, or `Health.degraded()` with optional key-value details. " +
        "Spring Boot automatically includes every `HealthIndicator` bean in the aggregate health response at `/actuator/health`.",
      code:
`@Component
public class ExternalApiHealthIndicator implements HealthIndicator {

    private final RestTemplate restTemplate;

    public ExternalApiHealthIndicator(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @Override
    public Health health() {
        try {
            ResponseEntity<String> response =
                restTemplate.getForEntity("https://api.example.com/ping", String.class);

            if (response.getStatusCode().is2xxSuccessful()) {
                return Health.up()
                    .withDetail("url", "https://api.example.com/ping")
                    .withDetail("statusCode", response.getStatusCode().value())
                    .build();
            }
            return Health.down()
                .withDetail("statusCode", response.getStatusCode().value())
                .build();
        } catch (Exception ex) {
            return Health.down(ex)
                .withDetail("error", ex.getMessage())
                .build();
        }
    }
}`
    },
    {
      step: 3,
      title: "InfoContributor — enrich /actuator/info",
      explanation:
        "The `/actuator/info` endpoint is empty by default. " +
        "Add static key-value pairs via `info.*` properties, or implement `InfoContributor` to contribute dynamic data at runtime — " +
        "such as the Git commit hash, database schema version, or feature-flag state.",
      code:
`# application.properties — static info
info.app.name=Order Service
info.app.version=2.4.1
info.app.environment=\${SPRING_PROFILES_ACTIVE:dev}

// Dynamic contributor bean
@Component
public class BuildInfoContributor implements InfoContributor {

    @Override
    public void contribute(Info.Builder builder) {
        builder.withDetail("build", Map.of(
            "timestamp",  Instant.now().toString(),
            "javaVersion", System.getProperty("java.version"),
            "startedAt",   ManagementFactory.getRuntimeMXBean().getStartTime()
        ));
    }
}

// GET /actuator/info → sample response:
// {
//   "app": { "name": "Order Service", "version": "2.4.1" },
//   "build": { "javaVersion": "21.0.3", "timestamp": "2026-05-19T10:00:00Z" }
// }`
    }
  ],

  keyTakeaways: [
    "Add `spring-boot-starter-actuator` and set `management.endpoints.web.exposure.include=*` to unlock all built-in endpoints.",
    "`/actuator/health` aggregates all `HealthIndicator` beans; `show-details=always` reveals per-component status.",
    "`/actuator/metrics/{name}` exposes Micrometer measurements — the foundation for Prometheus scraping.",
    "Implement `HealthIndicator` for domain-specific readiness checks (DB reachability, third-party API pings).",
    "Use `InfoContributor` or `info.*` properties to surface build metadata and Git revision on `/actuator/info`.",
    "In production, expose Actuator on a separate management port and protect it with Spring Security or network rules."
  ],

  practiceQuestions: [
    mcq(
      "actuator-mcq-1",
      "Which property exposes ALL Actuator endpoints over HTTP?",
      [
        "management.endpoints.enabled=true",
        "management.endpoints.web.exposure.include=*",
        "actuator.expose.all=true",
        "management.security.enabled=false"
      ],
      1,
      "`management.endpoints.web.exposure.include=*` is the correct property. Setting it to `*` exposes every available Actuator endpoint over HTTP/HTTPS."
    ),
    coding(
      "actuator-coding-1",
      "Create a custom `HealthIndicator` called `DatabaseQueueHealthIndicator` that checks whether an injected `QueueMonitor` bean reports fewer than 1000 pending messages. Return `Health.up()` with a `pendingMessages` detail when healthy, or `Health.down()` with the detail when the threshold is exceeded.",
      `@Component
public class DatabaseQueueHealthIndicator implements HealthIndicator {

    private final QueueMonitor queueMonitor;

    public DatabaseQueueHealthIndicator(QueueMonitor queueMonitor) {
        this.queueMonitor = queueMonitor;
    }

    @Override
    public Health health() {
        // TODO: get pending message count from queueMonitor
        // return Health.up() or Health.down() with detail
        return Health.unknown().build();
    }
}`,
      `@Component
public class DatabaseQueueHealthIndicator implements HealthIndicator {

    private static final long THRESHOLD = 1000L;
    private final QueueMonitor queueMonitor;

    public DatabaseQueueHealthIndicator(QueueMonitor queueMonitor) {
        this.queueMonitor = queueMonitor;
    }

    @Override
    public Health health() {
        long pending = queueMonitor.getPendingMessageCount();
        if (pending < THRESHOLD) {
            return Health.up()
                .withDetail("pendingMessages", pending)
                .build();
        }
        return Health.down()
            .withDetail("pendingMessages", pending)
            .withDetail("threshold", THRESHOLD)
            .build();
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Prometheus
// ─────────────────────────────────────────────
const TOPIC_PROMETHEUS = {
  id: "prometheus",
  title: "Prometheus Metrics",
  courseId: "spring-boot-advanced",
  section: "sba-monitoring",
  prev: "actuator",
  next: "grafana",

  introduction:
    "Prometheus is an open-source time-series monitoring system that works by periodically scraping HTTP endpoints for metric data. " +
    "Spring Boot integrates with Prometheus through Micrometer — the vendor-neutral metrics facade that abstracts counters, gauges, timers, and distribution summaries. " +
    "Adding `micrometer-registry-prometheus` to your build causes Micrometer to maintain an in-memory Prometheus-format registry, " +
    "and Actuator exposes it at `/actuator/prometheus`. " +
    "Prometheus then pulls that endpoint on a configurable interval (e.g. every 15 seconds), stores the samples in its time-series database (TSDB), " +
    "and makes them queryable via PromQL. " +
    "Out of the box you get JVM heap/GC metrics, HTTP request rate and latency histograms, DataSource connection pool stats, and Kafka consumer lag — " +
    "all without writing a single line of metrics code. " +
    "For business-level observability you can inject `MeterRegistry` into any Spring bean and record custom metrics.",

  realWorldAnalogy: {
    title: "Electricity Smart Meter & Utility Company",
    body:
      "Your Spring Boot application is a house. " +
      "Micrometer installs smart electricity meters on every circuit (JVM, HTTP, DB pool). " +
      "The `/actuator/prometheus` endpoint is the meter cupboard — it displays all current readings in a standardised format (Prometheus text format). " +
      "The Prometheus server is the utility company's van that drives by every 15 seconds, opens the meter cupboard, and records the readings in a central database. " +
      "Later, an analyst (PromQL / Grafana) can ask: 'What was the average power draw between 9 am and 10 am last Tuesday?' " +
      "Your custom counters and gauges are like additional sub-meters you install on specific appliances (the payment service, the notification queue) to track their individual consumption."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Add the Micrometer Prometheus registry",
      explanation:
        "Add `micrometer-registry-prometheus` to your build alongside `spring-boot-starter-actuator`. " +
        "Spring Boot auto-configures a `PrometheusMeterRegistry` bean and wires it to Actuator. " +
        "Expose the prometheus endpoint in `application.properties` so Prometheus can scrape it.",
      code:
`<!-- pom.xml -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
<dependency>
    <groupId>io.micrometer</groupId>
    <artifactId>micrometer-registry-prometheus</artifactId>
</dependency>

# application.properties
management.endpoints.web.exposure.include=health,info,prometheus
management.endpoint.prometheus.enabled=true

# Optional: add common tags applied to every metric
management.metrics.tags.application=\${spring.application.name}
management.metrics.tags.environment=\${SPRING_PROFILES_ACTIVE:dev}`
    },
    {
      step: 2,
      title: "Configure Prometheus to scrape the Spring Boot app",
      explanation:
        "In `prometheus.yml` add a `scrape_config` job pointing to your application's host and port. " +
        "The `metrics_path` must match the Actuator endpoint — by default `/actuator/prometheus`. " +
        "After reloading Prometheus (`kill -HUP <pid>` or the `/-/reload` endpoint) you can verify the target is UP in the Prometheus UI under *Status → Targets*.",
      code:
`# prometheus.yml
global:
  scrape_interval: 15s       # How often Prometheus scrapes targets
  evaluation_interval: 15s   # How often rules are evaluated

scrape_configs:
  - job_name: "spring-boot-order-service"
    metrics_path: "/actuator/prometheus"
    scrape_interval: 10s
    static_configs:
      - targets: ["localhost:8080"]
        labels:
          service: "order-service"
          env: "production"

  # If the app runs in Kubernetes, use kubernetes_sd_configs instead:
  # - job_name: "k8s-spring-apps"
  #   kubernetes_sd_configs:
  #     - role: pod
  #   relabel_configs:
  #     - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]
  #       action: keep
  #       regex: true`
    },
    {
      step: 3,
      title: "Record custom Counter, Gauge, and Timer",
      explanation:
        "Inject `MeterRegistry` into any Spring component and use its fluent builder API to create custom metrics. " +
        "A `Counter` tracks a monotonically-increasing value (orders placed, errors thrown). " +
        "A `Gauge` tracks a value that can go up or down (queue depth, active sessions). " +
        "A `Timer` measures duration and throughput simultaneously (payment processing time).",
      code:
`@Service
public class OrderService {

    private final Counter ordersPlacedCounter;
    private final Counter ordersFailedCounter;
    private final Timer   orderProcessingTimer;
    private final AtomicLong pendingOrdersGauge;

    public OrderService(MeterRegistry registry) {
        this.ordersPlacedCounter = Counter.builder("orders.placed")
            .description("Total orders successfully placed")
            .tag("channel", "web")
            .register(registry);

        this.ordersFailedCounter = Counter.builder("orders.failed")
            .description("Total orders that failed validation or payment")
            .register(registry);

        this.orderProcessingTimer = Timer.builder("orders.processing.duration")
            .description("Time taken to process an order end-to-end")
            .publishPercentiles(0.5, 0.95, 0.99)   // p50, p95, p99
            .register(registry);

        this.pendingOrdersGauge = new AtomicLong(0);
        Gauge.builder("orders.pending", pendingOrdersGauge, AtomicLong::get)
            .description("Orders currently awaiting fulfilment")
            .register(registry);
    }

    public Order placeOrder(OrderRequest req) {
        pendingOrdersGauge.incrementAndGet();
        return orderProcessingTimer.record(() -> {
            try {
                Order order = processOrder(req);
                ordersPlacedCounter.increment();
                return order;
            } catch (Exception ex) {
                ordersFailedCounter.increment();
                throw ex;
            } finally {
                pendingOrdersGauge.decrementAndGet();
            }
        });
    }
}`
    }
  ],

  keyTakeaways: [
    "Add `micrometer-registry-prometheus` to publish metrics in Prometheus text format at `/actuator/prometheus`.",
    "Configure `prometheus.yml` with a `scrape_configs` entry pointing at your app's `/actuator/prometheus` path.",
    "Use `Counter` for monotonic counts, `Gauge` for current-value snapshots, and `Timer` for latency + throughput.",
    "Common tags (application name, environment) applied via `management.metrics.tags.*` appear on every metric.",
    "PromQL expressions like `rate(http_server_requests_seconds_count[1m])` give per-second request rates over the last minute.",
    "Micrometer auto-instruments JVM heap, GC pauses, DataSource pool, and Spring MVC HTTP requests with zero extra code."
  ],

  practiceQuestions: [
    mcq(
      "prometheus-mcq-1",
      "Which Actuator endpoint does Prometheus scrape to collect Spring Boot metrics?",
      [
        "/actuator/metrics",
        "/actuator/health",
        "/actuator/prometheus",
        "/metrics/prometheus"
      ],
      2,
      "`/actuator/prometheus` is the endpoint exposed by the Micrometer Prometheus registry. `/actuator/metrics` returns JSON in Micrometer's own format, which Prometheus cannot parse directly."
    ),
    coding(
      "prometheus-coding-1",
      "Inject `MeterRegistry` into a `PaymentService` and create: (1) a `Counter` named `payments.processed` tagged with `method` (e.g. 'card', 'wallet'), and (2) a `Timer` named `payments.duration`. Record the counter and timer each time `processPayment(method, amount)` is called.",
      `@Service
public class PaymentService {

    // TODO: declare Counter and Timer fields

    public PaymentService(MeterRegistry registry) {
        // TODO: build and register the Counter and Timer
    }

    public PaymentResult processPayment(String method, BigDecimal amount) {
        // TODO: record timer; inside the timed block increment the counter
        return doProcess(method, amount);
    }

    private PaymentResult doProcess(String method, BigDecimal amount) {
        // Simulate processing
        return new PaymentResult("SUCCESS");
    }
}`,
      `@Service
public class PaymentService {

    private final MeterRegistry registry;
    private final Timer paymentTimer;

    public PaymentService(MeterRegistry registry) {
        this.registry = registry;
        this.paymentTimer = Timer.builder("payments.duration")
            .description("Time taken to process a payment")
            .publishPercentiles(0.5, 0.95, 0.99)
            .register(registry);
    }

    public PaymentResult processPayment(String method, BigDecimal amount) {
        return paymentTimer.record(() -> {
            PaymentResult result = doProcess(method, amount);
            Counter.builder("payments.processed")
                .description("Total payments processed")
                .tag("method", method)
                .register(registry)
                .increment();
            return result;
        });
    }

    private PaymentResult doProcess(String method, BigDecimal amount) {
        return new PaymentResult("SUCCESS");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. Grafana
// ─────────────────────────────────────────────
const TOPIC_GRAFANA = {
  id: "grafana",
  title: "Grafana Dashboards & Alerting",
  courseId: "spring-boot-advanced",
  section: "sba-monitoring",
  prev: "prometheus",
  next: "centralized-logging",

  introduction:
    "Grafana is an open-source observability platform that turns raw time-series data from Prometheus (and dozens of other data sources) into rich, interactive dashboards. " +
    "You connect Grafana to Prometheus as a data source, then build panels using PromQL expressions — each panel can be a time-series graph, a stat tile, a gauge, a heatmap, or a table. " +
    "The Spring Boot community publishes a ready-made dashboard (Grafana dashboard ID 4701, 'JVM Micrometer') that visualises heap usage, GC pause time, thread counts, " +
    "HTTP request rates, and error ratios out of the box by simply importing the dashboard JSON. " +
    "Grafana Alerting lets you define threshold rules on any PromQL expression; when a panel value breaches a threshold Grafana fires notifications to Slack, PagerDuty, email, or any webhook. " +
    "Combined with Prometheus, Grafana provides the 'M' in the modern observability triad: Metrics (Grafana + Prometheus), Logs (Loki or ELK), and Traces (Tempo or Jaeger).",

  realWorldAnalogy: {
    title: "Control Room Operator with Video Wall",
    body:
      "Prometheus is the sensor network silently collecting readings across a factory floor. " +
      "Grafana is the operator's control room: a wall of screens that translates thousands of raw sensor readings into colour-coded dashboards the operator can understand at a glance. " +
      "When a conveyor belt (HTTP request queue) starts running too hot (p99 latency spikes), a red alert flashes on screen and an alarm sounds (Slack alert). " +
      "The operator can drill into any screen, zoom in on the last 5 minutes, and compare it with yesterday's baseline — all without touching the machinery itself."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Connect Grafana to Prometheus as a data source",
      explanation:
        "In the Grafana UI navigate to *Configuration → Data Sources → Add data source* and choose Prometheus. " +
        "Set the URL to your Prometheus server (e.g. `http://prometheus:9090`). " +
        "Grafana will test the connection and, if successful, you can immediately start writing PromQL queries in panels. " +
        "For Docker Compose setups you can provision the data source declaratively via a YAML file.",
      code:
`# grafana/provisioning/datasources/prometheus.yml
# (mounted at /etc/grafana/provisioning/datasources/ in the Grafana container)
apiVersion: 1

datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
    jsonData:
      timeInterval: "15s"

# docker-compose.yml excerpt
services:
  grafana:
    image: grafana/grafana:10.4.0
    ports:
      - "3000:3000"
    volumes:
      - grafana-storage:/var/lib/grafana
      - ./grafana/provisioning:/etc/grafana/provisioning
    environment:
      GF_SECURITY_ADMIN_PASSWORD: admin
    depends_on:
      - prometheus

volumes:
  grafana-storage:`
    },
    {
      step: 2,
      title: "Import the Spring Boot JVM dashboard and key PromQL queries",
      explanation:
        "Grafana dashboard ID 4701 covers the most important JVM and HTTP metrics automatically. " +
        "Import it via *Dashboards → Import → Enter ID 4701*. " +
        "Below are the core PromQL expressions it uses — understanding them lets you build custom panels for your own metrics.",
      code:
`# ── HTTP Request Rate (requests per second, last 1 minute) ──
rate(http_server_requests_seconds_count{application="order-service"}[1m])

# ── HTTP Error Rate (5xx responses as a percentage) ──
sum(rate(http_server_requests_seconds_count{status=~"5.."}[1m]))
  / sum(rate(http_server_requests_seconds_count[1m])) * 100

# ── p99 HTTP latency (seconds) ──
histogram_quantile(0.99,
  sum(rate(http_server_requests_seconds_bucket[5m])) by (le, uri)
)

# ── JVM Heap Used (bytes) ──
jvm_memory_used_bytes{area="heap", application="order-service"}

# ── GC Pause Rate (pauses per second) ──
rate(jvm_gc_pause_seconds_count[1m])

# ── Active DB Connections ──
hikaricp_connections_active{application="order-service"}

# ── Custom business metric: orders placed per minute ──
rate(orders_placed_total{application="order-service"}[1m]) * 60`
    },
    {
      step: 3,
      title: "Define alert rules in Grafana",
      explanation:
        "Grafana Alerting (v9+) lets you create rules directly on any dashboard panel or in the unified alerting UI. " +
        "Each rule has a PromQL condition, an evaluation interval, a pending period (how long the condition must be true before firing), " +
        "and one or more contact points (Slack, email, PagerDuty). " +
        "Rules are stored as YAML and can be provisioned as code.",
      code:
`# grafana/provisioning/alerting/rules.yml
apiVersion: 1

groups:
  - orgId: 1
    name: "Spring Boot Alerts"
    folder: "Production"
    interval: 1m
    rules:
      - uid: "high-error-rate"
        title: "High HTTP 5xx Error Rate"
        condition: C
        data:
          - refId: A
            queryType: ""
            relativeTimeRange:
              from: 300
              to: 0
            model:
              expr: >
                sum(rate(http_server_requests_seconds_count{status=~"5.."}[1m]))
                / sum(rate(http_server_requests_seconds_count[1m])) * 100
              intervalMs: 1000
              maxDataPoints: 43200
          - refId: C
            queryType: ""
            relativeTimeRange:
              from: 0
              to: 0
            model:
              type: threshold
              conditions:
                - evaluator:
                    params: [5]       # alert if error rate > 5 %
                    type: gt
                  operator:
                    type: and
                  query:
                    params: [A]
        noDataState: NoData
        execErrState: Error
        for: 2m                       # must be true for 2 minutes before firing
        annotations:
          summary: "HTTP 5xx error rate above 5% for 2 minutes"
        labels:
          severity: critical`
    }
  ],

  keyTakeaways: [
    "Add Prometheus as a Grafana data source (URL: http://prometheus:9090) to start querying Spring Boot metrics with PromQL.",
    "Import Grafana dashboard ID 4701 for an instant JVM + HTTP overview with zero configuration.",
    "`rate()` computes per-second rates from counters; `histogram_quantile()` derives latency percentiles from histograms.",
    "Grafana Alerting rules fire to contact points (Slack, email, PagerDuty) when a PromQL condition is breached for a configured duration.",
    "Provision dashboards and alert rules as YAML files in `/etc/grafana/provisioning/` for infrastructure-as-code deployments.",
    "The golden signals to visualise for any service are: Latency (p50/p95/p99), Traffic (RPS), Errors (5xx rate), and Saturation (CPU / heap / thread pool)."
  ],

  practiceQuestions: [
    mcq(
      "grafana-mcq-1",
      "Which PromQL function is used to calculate a latency percentile (e.g. p99) from a Micrometer histogram?",
      [
        "rate()",
        "avg_over_time()",
        "histogram_quantile()",
        "quantile_over_time()"
      ],
      2,
      "`histogram_quantile(phi, histogram_metric_bucket)` computes the phi-th quantile (e.g. 0.99 for p99) from a histogram metric's bucket series. `rate()` is used for per-second rates of counters, not percentiles."
    ),
    coding(
      "grafana-coding-1",
      "Write the PromQL expression to calculate the 95th-percentile (p95) HTTP request duration in seconds over the last 5 minutes for the application tagged `application='inventory-service'`. Use the standard Spring Boot histogram metric `http_server_requests_seconds_bucket`.",
      `# Write your PromQL expression here:
histogram_quantile(
  # phi value for p95
  # metric with the correct label filter and rate window
)`,
      `histogram_quantile(
  0.95,
  sum(
    rate(
      http_server_requests_seconds_bucket{application="inventory-service"}[5m]
    )
  ) by (le)
)

# Breakdown:
# 0.95                → 95th percentile
# rate(...[5m])       → per-second rate of bucket increments over 5 minutes
# sum(...) by (le)    → aggregate across all URIs/methods, keeping bucket boundaries (le)
# histogram_quantile  → interpolates the p95 latency from the bucket distribution`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. Centralized Logging
// ─────────────────────────────────────────────
const TOPIC_CENTRALIZED_LOGGING = {
  id: "centralized-logging",
  title: "Centralized Logging (ELK / Loki)",
  courseId: "spring-boot-advanced",
  section: "sba-monitoring",
  prev: "grafana",
  next: "swagger-openapi",

  introduction:
    "In a microservices architecture, application logs are scattered across dozens of containers and VMs. " +
    "Centralized logging aggregates all logs into a single queryable store so on-call engineers can search across services in real time. " +
    "The two dominant open-source stacks are ELK (Elasticsearch + Logstash + Kibana) and the newer Grafana Loki stack (Promtail/Alloy + Loki + Grafana). " +
    "ELK indexes every log field and supports full-text search and complex aggregations via KQL or Elasticsearch DSL. " +
    "Loki takes a lighter approach: it indexes only labels (pod name, app name, level) and stores log lines as compressed chunks, " +
    "making it significantly cheaper to operate at scale while still supporting label-based filtering and LogQL for query. " +
    "Spring Boot uses Logback by default; you configure a custom `logback-spring.xml` appender to ship logs as structured JSON to either Logstash (ELK) or Loki (via HTTP or Promtail).",

  realWorldAnalogy: {
    title: "Central Post Office with Sorting Facility",
    body:
      "Imagine each microservice is a post office branch writing letters (log entries) all day. " +
      "Without centralised logging, investigating a problem means visiting every branch, opening every drawer, and reading every letter manually — impossible at scale. " +
      "Logstash (or Promtail) is the postal van that collects mail from every branch on a schedule. " +
      "Elasticsearch (or Loki) is the central sorting warehouse that indexes parcels by sender, date, and priority so any item can be retrieved in milliseconds. " +
      "Kibana (or Grafana) is the front desk where the postal inspector (on-call engineer) types 'show me all PRIORITY letters from the Payment branch in the last 10 minutes' and gets instant results."
  },

  conceptSteps: [
    {
      step: 1,
      title: "ELK stack — Logstash pipeline and Elasticsearch index",
      explanation:
        "Configure Spring Boot to output structured JSON logs using `logstash-logback-encoder`. " +
        "A Logstash pipeline reads from a TCP or UDP input (or reads log files), optionally transforms fields, and outputs to Elasticsearch. " +
        "Kibana then connects to Elasticsearch to provide search, dashboards, and log analytics.",
      code:
`<!-- pom.xml — structured JSON log encoder -->
<dependency>
    <groupId>net.logstash.logback</groupId>
    <artifactId>logstash-logback-encoder</artifactId>
    <version>7.4</version>
</dependency>

<!-- src/main/resources/logback-spring.xml -->
<configuration>
    <springProperty scope="context" name="appName" source="spring.application.name"/>

    <!-- JSON appender → Logstash TCP input -->
    <appender name="LOGSTASH" class="net.logstash.logback.appender.LogstashTcpSocketAppender">
        <destination>logstash:5044</destination>
        <encoder class="net.logstash.logback.encoder.LogstashEncoder">
            <customFields>{"application":"\${appName}","environment":"\${spring.profiles.active:-dev}"}</customFields>
        </encoder>
    </appender>

    <!-- Also keep console output -->
    <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
        <encoder class="net.logstash.logback.encoder.LogstashEncoder"/>
    </appender>

    <root level="INFO">
        <appender-ref ref="LOGSTASH"/>
        <appender-ref ref="CONSOLE"/>
    </root>
</configuration>

# logstash/pipeline/logstash.conf
input {
  tcp {
    port  => 5044
    codec => json_lines
  }
}

filter {
  date {
    match => ["@timestamp", "ISO8601"]
  }
  mutate {
    remove_field => ["host", "port"]   # remove noisy fields
  }
}

output {
  elasticsearch {
    hosts    => ["http://elasticsearch:9200"]
    index    => "spring-logs-%{application}-%{+YYYY.MM.dd}"
    user     => "elastic"
    password => "changeme"
  }
  stdout { codec => rubydebug }        # helpful for debugging the pipeline
}`
    },
    {
      step: 2,
      title: "Loki stack — lightweight label-based log aggregation",
      explanation:
        "Loki stores logs indexed only by labels, making it far cheaper than Elasticsearch for high-volume log ingestion. " +
        "Promtail (or Grafana Alloy) reads log files or Docker container output and ships them to Loki with labels. " +
        "Grafana queries Loki using LogQL — a label-filter + line-filter syntax similar to PromQL.",
      code:
`<!-- pom.xml — Loki Logback appender -->
<dependency>
    <groupId>com.github.loki4j</groupId>
    <artifactId>loki-logback-appender</artifactId>
    <version>1.5.1</version>
</dependency>

<!-- src/main/resources/logback-spring.xml -->
<configuration>
    <springProperty scope="context" name="appName" source="spring.application.name"/>
    <springProperty scope="context" name="activeProfile" source="spring.profiles.active" defaultValue="dev"/>

    <appender name="LOKI" class="com.github.loki4j.logback.Loki4jAppender">
        <http>
            <url>http://loki:3100/loki/api/v1/push</url>
        </http>
        <format>
            <label>
                <pattern>app=\${appName},env=\${activeProfile},level=%level,logger=%logger{0}</pattern>
            </label>
            <message>
                <pattern>%d{ISO8601} [%thread] %-5level %logger{36} - %msg%n</pattern>
            </message>
            <sortByTime>true</sortByTime>
        </format>
    </appender>

    <root level="INFO">
        <appender-ref ref="LOKI"/>
    </root>
</configuration>

# LogQL queries in Grafana (Data source: Loki)
# Show all ERROR logs for the order-service:
{app="order-service"} |= "ERROR"

# Count error rate per minute:
sum(rate({app="order-service"} |= "ERROR" [1m])) by (level)

# Parse JSON fields from log message and filter by userId:
{app="order-service"} | json | userId = "user-42"`
    },
    {
      step: 3,
      title: "Add correlation IDs for distributed tracing across log lines",
      explanation:
        "In a microservices call chain, a single user request spawns log entries across multiple services. " +
        "A correlation ID (or trace ID when using Micrometer Tracing / Sleuth) added to every log event lets you filter all log lines for a single request across all services in Kibana or Grafana. " +
        "Spring Boot 3 + Micrometer Tracing auto-propagates `traceId` and `spanId` through the MDC (Mapped Diagnostic Context).",
      code:
`<!-- pom.xml — Micrometer Tracing with Brave (Zipkin-compatible) -->
<dependency>
    <groupId>io.micrometer</groupId>
    <artifactId>micrometer-tracing-bridge-brave</artifactId>
</dependency>
<dependency>
    <groupId>io.zipkin.reporter2</groupId>
    <artifactId>zipkin-reporter-brave</artifactId>
</dependency>

# application.properties
management.tracing.sampling.probability=1.0   # sample 100% in dev, lower in prod
spring.application.name=order-service

# logback-spring.xml pattern — include traceId and spanId from MDC
# (Micrometer Tracing populates these automatically)
<encoder class="net.logstash.logback.encoder.LogstashEncoder">
    <provider class="net.logstash.logback.composite.loggingevent.MdcJsonProvider"/>
</encoder>

# Resulting JSON log line:
# {
#   "@timestamp": "2026-05-19T10:23:45.123Z",
#   "level": "INFO",
#   "logger_name": "c.e.order.OrderService",
#   "message": "Order ORD-999 placed successfully",
#   "traceId": "6f2e4b1a3c8d5e7f",     ← same across all services for this request
#   "spanId":  "9a1b2c3d4e5f6a7b",
#   "application": "order-service"
# }

# Kibana KQL to find all logs for a trace:
# traceId: "6f2e4b1a3c8d5e7f"`
    }
  ],

  keyTakeaways: [
    "ELK (Elasticsearch + Logstash + Kibana) indexes every log field for full-text search; Loki indexes only labels for lower cost.",
    "Use `logstash-logback-encoder` for JSON logs to Logstash (ELK), or `loki-logback-appender` for direct push to Loki.",
    "Structured JSON logs (instead of plain text) allow Kibana/Grafana to filter, aggregate, and visualise individual fields.",
    "Micrometer Tracing (Spring Boot 3) auto-injects `traceId`/`spanId` into MDC so every log line carries a correlation ID.",
    "LogQL (`{app=\"svc\"} |= \"ERROR\"`) and KQL (`level: ERROR AND app: order-service`) are the primary query languages for Loki and Kibana respectively.",
    "In production, ship logs asynchronously (using an async wrapper appender) to avoid blocking application threads on network I/O."
  ],

  practiceQuestions: [
    mcq(
      "centralized-logging-mcq-1",
      "What is the primary difference between Loki and Elasticsearch for log storage?",
      [
        "Loki is written in Java; Elasticsearch is written in Go",
        "Loki indexes only labels; Elasticsearch indexes the full log content",
        "Loki requires Logstash; Elasticsearch does not",
        "Loki stores logs in relational tables; Elasticsearch uses documents"
      ],
      1,
      "Loki indexes only stream labels (e.g. app name, level, pod), storing log content as compressed chunks. This makes it much cheaper to operate than Elasticsearch, which indexes every field of every log line for full-text search."
    ),
    coding(
      "centralized-logging-coding-1",
      "Configure a `logback-spring.xml` that sends structured JSON logs to a Loki instance at `http://loki:3100` with labels `app` (from `spring.application.name`) and `level` (the log level). Also keep a console appender.",
      `<!-- src/main/resources/logback-spring.xml -->
<configuration>
    <!-- TODO: declare springProperty for app name -->

    <!-- TODO: Loki4j appender pointing to http://loki:3100 with correct labels -->

    <!-- TODO: console appender -->

    <!-- TODO: root logger at INFO level using both appenders -->
</configuration>`,
      `<!-- src/main/resources/logback-spring.xml -->
<configuration>
    <springProperty scope="context" name="appName" source="spring.application.name" defaultValue="my-app"/>

    <appender name="LOKI" class="com.github.loki4j.logback.Loki4jAppender">
        <http>
            <url>http://loki:3100/loki/api/v1/push</url>
        </http>
        <format>
            <label>
                <pattern>app=\${appName},level=%level</pattern>
            </label>
            <message>
                <pattern>%d{ISO8601} [%thread] %-5level %logger{36} - %msg%n</pattern>
            </message>
            <sortByTime>true</sortByTime>
        </format>
    </appender>

    <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
        <encoder>
            <pattern>%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} - %msg%n</pattern>
        </encoder>
    </appender>

    <root level="INFO">
        <appender-ref ref="LOKI"/>
        <appender-ref ref="CONSOLE"/>
    </root>
</configuration>`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 9 — sba-api-docs
// ─────────────────────────────────────────────

// 5. Swagger / OpenAPI
// ─────────────────────────────────────────────
const TOPIC_SWAGGER_OPENAPI = {
  id: "swagger-openapi",
  title: "Swagger / OpenAPI Documentation",
  courseId: "spring-boot-advanced",
  section: "sba-api-docs",
  prev: "centralized-logging",
  next: "api-versioning",

  introduction:
    "OpenAPI (formerly Swagger) is the industry-standard specification for describing RESTful APIs in a machine-readable JSON or YAML format. " +
    "The `springdoc-openapi` library integrates seamlessly with Spring Boot 3: it inspects your `@RestController` classes at startup and generates an OpenAPI 3.x document automatically, " +
    "then serves an interactive Swagger UI at `/swagger-ui.html`. " +
    "You enrich the generated documentation with annotations from `io.swagger.v3.oas.annotations`: " +
    "`@Operation` describes an endpoint, `@ApiResponse` documents HTTP status codes, `@Schema` shapes the model JSON, and `@SecurityRequirement` wires JWT bearer auth into the UI. " +
    "The result is always-current, auto-generated API documentation that doubles as a live sandbox — frontend developers and API consumers can execute requests directly from the browser. " +
    "The raw OpenAPI JSON at `/v3/api-docs` can also be imported into Postman, Insomnia, or an API gateway with zero manual work.",

  realWorldAnalogy: {
    title: "Restaurant Menu with Live Ordering Terminal",
    body:
      "Without API documentation, consuming a REST API is like walking into a restaurant with no menu — you have to guess what dishes exist, what ingredients each contains, and what format the kitchen expects your order in. " +
      "Swagger UI is the menu board plus a self-service ordering terminal. " +
      "`@Operation` writes the dish description on the menu. " +
      "`@ApiResponse` lists what the kitchen will send back (a plate of food, a 'dish unavailable' apology, or a 'please show ID' card). " +
      "`@Schema` specifies the exact portion size and allowed toppings (the request/response schema). " +
      "The Swagger UI terminal lets any customer (developer) order directly without phoning the chef (writing a manual HTTP request), and the kitchen (your API) will honour the order in real time."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Add springdoc-openapi and configure the UI",
      explanation:
        "Add a single dependency: `springdoc-openapi-starter-webmvc-ui`. " +
        "Spring Boot auto-configures everything — the OpenAPI document is available at `/v3/api-docs` and the Swagger UI at `/swagger-ui.html`. " +
        "You can customise the title, version, and description via an `OpenAPI` bean, and configure paths through `application.properties`.",
      code:
`<!-- pom.xml -->
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>2.5.0</version>
</dependency>

# application.properties
springdoc.api-docs.path=/v3/api-docs
springdoc.swagger-ui.path=/swagger-ui.html
springdoc.swagger-ui.operationsSorter=method
springdoc.swagger-ui.tagsSorter=alpha
# Group multiple controllers into logical API groups:
springdoc.group-configs[0].group=public
springdoc.group-configs[0].paths-to-match=/api/v1/public/**
springdoc.group-configs[1].group=admin
springdoc.group-configs[1].paths-to-match=/api/v1/admin/**

// Custom OpenAPI metadata bean
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("Order Service API")
                .version("v2.4.1")
                .description("REST API for order placement and fulfilment")
                .contact(new Contact()
                    .name("Platform Team")
                    .email("platform@example.com"))
                .license(new License().name("Apache 2.0")))
            .externalDocs(new ExternalDocumentation()
                .description("Internal Wiki")
                .url("https://wiki.example.com/order-service"));
    }
}`
    },
    {
      step: 2,
      title: "Annotate controllers with @Operation and @ApiResponse",
      explanation:
        "`@Operation` enriches an endpoint with a summary and detailed description shown in the Swagger UI. " +
        "`@ApiResponse` documents the possible HTTP responses with their status codes and schema references. " +
        "`@Parameter` documents path/query/header parameters beyond what Spring's `@PathVariable` / `@RequestParam` annotations already capture.",
      code:
`@RestController
@RequestMapping("/api/v1/orders")
@Tag(name = "Orders", description = "Order placement and management")
public class OrderController {

    @Operation(
        summary     = "Place a new order",
        description = "Creates a new order in PENDING state. Payment is captured asynchronously."
    )
    @ApiResponses({
        @ApiResponse(responseCode = "201", description = "Order created",
            content = @Content(schema = @Schema(implementation = OrderResponse.class))),
        @ApiResponse(responseCode = "400", description = "Invalid request payload",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "401", description = "Unauthenticated"),
        @ApiResponse(responseCode = "429", description = "Rate limit exceeded")
    })
    @SecurityRequirement(name = "bearerAuth")
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse placeOrder(
        @RequestBody @Valid OrderRequest request,
        @Parameter(description = "Idempotency key to prevent duplicate submissions", example = "550e8400-e29b-41d4-a716-446655440000")
        @RequestHeader(value = "Idempotency-Key", required = false) String idempotencyKey
    ) {
        return orderService.place(request, idempotencyKey);
    }

    @Operation(summary = "Get order by ID")
    @ApiResponse(responseCode = "200", description = "Order found")
    @ApiResponse(responseCode = "404", description = "Order not found")
    @GetMapping("/{orderId}")
    public OrderResponse getOrder(
        @Parameter(description = "Unique order identifier", example = "ORD-00042")
        @PathVariable String orderId
    ) {
        return orderService.findById(orderId);
    }
}`
    },
    {
      step: 3,
      title: "@Schema for models and @SecurityRequirement for JWT",
      explanation:
        "Use `@Schema` on DTO classes and fields to add descriptions, examples, and validation constraints to the generated JSON schema. " +
        "For JWT authentication, declare a `SecurityScheme` bean and reference it with `@SecurityRequirement` on protected endpoints — " +
        "this adds an 'Authorize' button to Swagger UI so testers can supply a Bearer token.",
      code:
`// DTO with @Schema annotations
@Schema(description = "Request payload for placing an order")
public class OrderRequest {

    @Schema(description = "Customer identifier", example = "cust-00123", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank
    private String customerId;

    @Schema(description = "List of items to order; must contain at least one item")
    @NotEmpty
    private List<OrderItem> items;

    @Schema(description = "Preferred delivery date (ISO-8601)", example = "2026-06-01", nullable = true)
    private LocalDate deliveryDate;
}

// SecurityScheme bean — adds JWT Bearer to Swagger UI
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
            .info(new Info().title("Order Service API").version("v2"))
            .addSecurityItem(new SecurityRequirement().addList("bearerAuth"))
            .components(new Components()
                .addSecuritySchemes("bearerAuth",
                    new SecurityScheme()
                        .name("bearerAuth")
                        .type(SecurityScheme.Type.HTTP)
                        .scheme("bearer")
                        .bearerFormat("JWT")
                        .description("Provide a valid JWT access token")
                ));
    }
}
// After this, the Swagger UI shows an 'Authorize' button.
// Testers paste in: Bearer eyJhbGci...
// and all subsequent test requests include the Authorization header automatically.`
    }
  ],

  keyTakeaways: [
    "Add `springdoc-openapi-starter-webmvc-ui` to auto-generate an OpenAPI 3 document at `/v3/api-docs` and a Swagger UI at `/swagger-ui.html`.",
    "`@Operation` and `@ApiResponse` annotate endpoints; `@Schema` enriches request/response DTOs with descriptions and examples.",
    "Declare a JWT `SecurityScheme` bean and add `@SecurityRequirement(name=\"bearerAuth\")` to protected endpoints to enable the Authorize button.",
    "The `/v3/api-docs` JSON can be imported directly into Postman, Insomnia, or API gateways — eliminating manual collection maintenance.",
    "Use `springdoc.group-configs` to partition your API into logical groups (public vs admin) shown as separate spec files in the UI.",
    "Keep `springdoc.swagger-ui.path=/swagger-ui.html` disabled or security-protected in production to prevent unintended API disclosure."
  ],

  practiceQuestions: [
    mcq(
      "swagger-openapi-mcq-1",
      "Which annotation documents the possible HTTP response codes and their schemas on a Spring MVC controller method?",
      [
        "@ResponseStatus",
        "@ApiResponse / @ApiResponses",
        "@ResponseBody",
        "@Schema"
      ],
      1,
      "`@ApiResponse` (repeated via `@ApiResponses`) from `io.swagger.v3.oas.annotations.responses` documents each possible HTTP response with a status code and optional schema reference. `@ResponseStatus` only declares a default status, not the full documentation."
    ),
    coding(
      "swagger-openapi-coding-1",
      "Add Swagger/OpenAPI documentation to the following `ProductController` endpoint. Use `@Operation` with a summary, `@ApiResponse` for 200 and 404, and annotate the `productId` path variable with `@Parameter`. Also add a `@Tag` on the class.",
      `@RestController
@RequestMapping("/api/v1/products")
public class ProductController {

    @GetMapping("/{productId}")
    public ProductResponse getProduct(@PathVariable String productId) {
        return productService.findById(productId);
    }
}`,
      `@RestController
@RequestMapping("/api/v1/products")
@Tag(name = "Products", description = "Product catalogue management")
public class ProductController {

    @Operation(
        summary     = "Get product by ID",
        description = "Returns full product details including pricing and stock level."
    )
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Product found",
            content = @Content(schema = @Schema(implementation = ProductResponse.class))),
        @ApiResponse(responseCode = "404", description = "Product not found",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @GetMapping("/{productId}")
    public ProductResponse getProduct(
        @Parameter(description = "Unique product identifier", example = "PROD-0042")
        @PathVariable String productId
    ) {
        return productService.findById(productId);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. API Versioning
// ─────────────────────────────────────────────
const TOPIC_API_VERSIONING = {
  id: "api-versioning",
  title: "API Versioning Strategies",
  courseId: "spring-boot-advanced",
  section: "sba-api-docs",
  prev: "swagger-openapi",
  next: "testcontainers",

  introduction:
    "API versioning lets you evolve a REST API — adding fields, changing response shapes, or removing deprecated endpoints — " +
    "without breaking existing clients. " +
    "Spring Boot supports four common versioning strategies, each with trade-offs: " +
    "URL path versioning (`/api/v1/users` vs `/api/v2/users`) is the most discoverable and easiest to test in a browser; " +
    "request header versioning (`X-API-Version: 2`) keeps URLs clean but requires clients to set a custom header; " +
    "content-type (media-type) versioning uses the `Accept` header (`Accept: application/vnd.company.v2+json`) and is the most RESTfully pure approach; " +
    "and query-parameter versioning (`/api/users?version=2`) is simple but pollutes query strings. " +
    "In practice, URL versioning is the most widely adopted because it is visible in logs, easy to route in API gateways, and requires no special client configuration. " +
    "Regardless of strategy, maintain backward compatibility within a major version, provide a clear deprecation timeline, and document version differences in your OpenAPI spec.",

  realWorldAnalogy: {
    title: "Software App Update Channels",
    body:
      "Think of a smartphone app that needs to support users who haven't updated yet alongside users on the latest version. " +
      "URL versioning is like having two separate app binaries: v1 and v2 live at distinct addresses — the old users keep using their familiar app while new users get enhanced features. " +
      "Header versioning is like a feature flag: all users download the same app, but a hidden setting in the request tells the server which experience to deliver. " +
      "Media-type versioning is the most precise: the client declares exactly what format it understands ('I can read application/vnd.company.v2+json') and the server responds accordingly — " +
      "like ordering a movie in 4K HDR vs SD based on your TV's declared capabilities."
  },

  conceptSteps: [
    {
      step: 1,
      title: "URL path versioning — the most common approach",
      explanation:
        "Place the version number in the URL path (`/api/v1/...`, `/api/v2/...`). " +
        "In Spring Boot you simply create separate controller classes (or methods) mapped to different path prefixes. " +
        "You can also use `@RequestMapping` at the class level with the version prefix to keep v1 and v2 controllers logically separated.",
      code:
`// V1 controller — existing contract kept stable
@RestController
@RequestMapping("/api/v1/users")
public class UserControllerV1 {

    @GetMapping("/{id}")
    public UserV1Response getUser(@PathVariable Long id) {
        User user = userService.findById(id);
        // V1 response: only name and email
        return new UserV1Response(user.getName(), user.getEmail());
    }
}

// V2 controller — new response shape with extra fields
@RestController
@RequestMapping("/api/v2/users")
public class UserControllerV2 {

    @GetMapping("/{id}")
    public UserV2Response getUser(@PathVariable Long id) {
        User user = userService.findById(id);
        // V2 response: name, email, phone, createdAt
        return new UserV2Response(
            user.getName(), user.getEmail(),
            user.getPhone(), user.getCreatedAt()
        );
    }
}

// GET /api/v1/users/42  → {"name":"Alice","email":"alice@example.com"}
// GET /api/v2/users/42  → {"name":"Alice","email":"alice@example.com","phone":"+44...","createdAt":"2026-01-10"}`
    },
    {
      step: 2,
      title: "Header versioning — version via custom request header",
      explanation:
        "Map the same URL to different methods using Spring's `headers` attribute on `@GetMapping`. " +
        "The client sends `X-API-Version: 1` or `X-API-Version: 2` and Spring routes to the matching handler. " +
        "This keeps URLs clean but requires clients to set the custom header — less visible in browser address bars.",
      code:
`@RestController
@RequestMapping("/api/users")
public class UserController {

    // Handles: GET /api/users/{id}  with header X-API-Version: 1
    @GetMapping(value = "/{id}", headers = "X-API-Version=1")
    public UserV1Response getUserV1(@PathVariable Long id) {
        User user = userService.findById(id);
        return new UserV1Response(user.getName(), user.getEmail());
    }

    // Handles: GET /api/users/{id}  with header X-API-Version=2
    @GetMapping(value = "/{id}", headers = "X-API-Version=2")
    public UserV2Response getUserV2(@PathVariable Long id) {
        User user = userService.findById(id);
        return new UserV2Response(
            user.getName(), user.getEmail(),
            user.getPhone(), user.getCreatedAt()
        );
    }
}

// curl -H "X-API-Version: 2" http://localhost:8080/api/users/42`
    },
    {
      step: 3,
      title: "Content-Type (media-type) versioning — Accept header negotiation",
      explanation:
        "Use the `produces` attribute to map different Accept header values to different handler methods. " +
        "The client declares `Accept: application/vnd.company.v1+json` or `application/vnd.company.v2+json`. " +
        "This is the most RESTfully pure approach — it uses HTTP content negotiation as designed — " +
        "but is harder to test in a browser and can be tricky to configure in API gateways.",
      code:
`@RestController
@RequestMapping("/api/users")
public class UserController {

    public static final String MEDIA_TYPE_V1 = "application/vnd.company.v1+json";
    public static final String MEDIA_TYPE_V2 = "application/vnd.company.v2+json";

    @GetMapping(value = "/{id}", produces = MEDIA_TYPE_V1)
    public UserV1Response getUserV1(@PathVariable Long id) {
        User user = userService.findById(id);
        return new UserV1Response(user.getName(), user.getEmail());
    }

    @GetMapping(value = "/{id}", produces = MEDIA_TYPE_V2)
    public UserV2Response getUserV2(@PathVariable Long id) {
        User user = userService.findById(id);
        return new UserV2Response(
            user.getName(), user.getEmail(),
            user.getPhone(), user.getCreatedAt()
        );
    }
}

// curl -H "Accept: application/vnd.company.v2+json" http://localhost:8080/api/users/42
// Response Content-Type: application/vnd.company.v2+json
// {"name":"Alice","email":"alice@example.com","phone":"+44...","createdAt":"2026-01-10"}`
    }
  ],

  keyTakeaways: [
    "URL versioning (`/api/v1/`, `/api/v2/`) is the most visible and widely adopted strategy; use separate controller classes per version.",
    "Header versioning (`X-API-Version: 2`) keeps URLs clean; Spring routes via the `headers` attribute on `@GetMapping`.",
    "Media-type versioning uses `Accept: application/vnd.company.v2+json` — the most RESTfully correct approach but harder to test manually.",
    "Never introduce breaking changes within a major version; use additive changes (new optional fields) within a version.",
    "Deprecate old versions with a `Deprecation` response header and a sunset date before removing them.",
    "Document all version differences in your OpenAPI spec using separate spec groups (`springdoc.group-configs`)."
  ],

  practiceQuestions: [
    mcq(
      "api-versioning-mcq-1",
      "In Spring Boot header versioning, which `@GetMapping` attribute is used to route requests based on a custom header value?",
      [
        "params",
        "consumes",
        "headers",
        "produces"
      ],
      2,
      "The `headers` attribute on `@GetMapping` (e.g. `headers = \"X-API-Version=2\"`) matches only requests that include that specific header value. `params` matches query parameters, `consumes` matches Content-Type, and `produces` matches the Accept header."
    ),
    coding(
      "api-versioning-coding-1",
      "Implement a `ProductController` that supports URL versioning. V1 returns only `name` and `price`. V2 returns `name`, `price`, `sku`, and `inStock`. Both versions map to `GET /api/v{n}/products/{id}`.",
      `// V1 response DTO
record ProductV1Response(String name, BigDecimal price) {}

// V2 response DTO
record ProductV2Response(String name, BigDecimal price, String sku, boolean inStock) {}

// TODO: implement V1 controller at /api/v1/products

// TODO: implement V2 controller at /api/v2/products`,
      `// V1 response DTO
record ProductV1Response(String name, BigDecimal price) {}

// V2 response DTO
record ProductV2Response(String name, BigDecimal price, String sku, boolean inStock) {}

@RestController
@RequestMapping("/api/v1/products")
public class ProductControllerV1 {

    private final ProductService productService;

    public ProductControllerV1(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/{id}")
    public ProductV1Response getProduct(@PathVariable Long id) {
        Product p = productService.findById(id);
        return new ProductV1Response(p.getName(), p.getPrice());
    }
}

@RestController
@RequestMapping("/api/v2/products")
public class ProductControllerV2 {

    private final ProductService productService;

    public ProductControllerV2(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/{id}")
    public ProductV2Response getProduct(@PathVariable Long id) {
        Product p = productService.findById(id);
        return new ProductV2Response(p.getName(), p.getPrice(), p.getSku(), p.isInStock());
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 10 — sba-testing-adv
// ─────────────────────────────────────────────

// 7. Testcontainers
// ─────────────────────────────────────────────
const TOPIC_TESTCONTAINERS = {
  id: "testcontainers",
  title: "Testcontainers",
  courseId: "spring-boot-advanced",
  section: "sba-testing-adv",
  prev: "api-versioning",
  next: "performance-testing",

  introduction:
    "Testcontainers is a Java library that launches real Docker containers during automated tests, replacing H2 in-memory fakes with actual PostgreSQL, MySQL, Kafka, Redis, or any other containerised service. " +
    "This eliminates entire categories of bugs caused by differences between the test database and production: dialect differences, constraint handling, stored procedures, and index behaviour. " +
    "Spring Boot 3.1 introduced first-class Testcontainers support: the `@ServiceConnection` annotation auto-wires container connection details into your Spring context, " +
    "and `@ImportTestcontainers` lets you reuse container definitions across multiple test classes. " +
    "Under the hood, `@DynamicPropertySource` (the pre-3.1 approach) allows you to override Spring properties (JDBC URL, port) programmatically after the container starts. " +
    "Containers are started once per test class (or per test run with singleton pattern), keeping test execution times manageable. " +
    "Testcontainers works seamlessly with `@SpringBootTest`, `@DataJpaTest`, and any other Spring test slice.",

  realWorldAnalogy: {
    title: "Test Kitchen with Real Ingredients",
    body:
      "Testing against an H2 in-memory database is like a chef rehearsing a recipe by substituting salt for sugar and water for milk — the process runs smoothly but the outcome bears little resemblance to the real dish. " +
      "Testcontainers provides a test kitchen stocked with the real ingredients: an actual MySQL container with the same version, the same charset, the same constraint behaviour as production. " +
      "The container is like a fresh, isolated kitchen that Docker spins up for your test session and tears down afterwards — no leftovers to contaminate the next test run. " +
      "Because the kitchen is real, every recipe (integration test) that passes here will pass in the restaurant (production) too."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Add dependencies and annotate the test class",
      explanation:
        "Add `spring-boot-testcontainers` and `testcontainers` BOM to your build. " +
        "Annotate your integration test class with `@Testcontainers` (JUnit 5 extension) so the library manages container lifecycle. " +
        "Declare the container as a `static` field annotated with `@Container` — `static` ensures the container is shared for all tests in the class.",
      code:
`<!-- pom.xml -->
<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.testcontainers</groupId>
            <artifactId>testcontainers-bom</artifactId>
            <version>1.19.8</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-testcontainers</artifactId>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.testcontainers</groupId>
        <artifactId>mysql</artifactId>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.testcontainers</groupId>
        <artifactId>junit-jupiter</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>`
    },
    {
      step: 2,
      title: "@DynamicPropertySource — wire container URL into Spring context",
      explanation:
        "After the MySQL container starts, its mapped port is assigned dynamically. " +
        "`@DynamicPropertySource` lets you override Spring `@Value` / `application.properties` values at test startup — " +
        "crucially the JDBC URL, username, and password — so Spring's DataSource points at the real container.",
      code:
`@SpringBootTest
@Testcontainers
class OrderRepositoryIntegrationTest {

    @Container
    static MySQLContainer<?> mysql = new MySQLContainer<>("mysql:8.3")
        .withDatabaseName("orderdb")
        .withUsername("testuser")
        .withPassword("testpass")
        .withInitScript("db/schema.sql");   // run DDL on first startup

    @DynamicPropertySource
    static void configureProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url",      mysql::getJdbcUrl);
        registry.add("spring.datasource.username", mysql::getUsername);
        registry.add("spring.datasource.password", mysql::getPassword);
        registry.add("spring.datasource.driver-class-name", () -> "com.mysql.cj.jdbc.Driver");
    }

    @Autowired
    private OrderRepository orderRepository;

    @Test
    void shouldPersistAndRetrieveOrder() {
        Order order = new Order("cust-001", List.of(new OrderItem("PROD-A", 2)));
        Order saved = orderRepository.save(order);

        Optional<Order> found = orderRepository.findById(saved.getId());

        assertThat(found).isPresent();
        assertThat(found.get().getCustomerId()).isEqualTo("cust-001");
        assertThat(found.get().getItems()).hasSize(1);
    }
}`
    },
    {
      step: 3,
      title: "Spring Boot 3.1+ @ServiceConnection — zero-config wiring",
      explanation:
        "Spring Boot 3.1 introduced `@ServiceConnection`, which auto-detects the container type and configures all DataSource (or other connection) properties automatically — " +
        "no `@DynamicPropertySource` boilerplate required. " +
        "It also supports `@ImportTestcontainers` to share container definitions across multiple test classes.",
      code:
`// Spring Boot 3.1+ — @ServiceConnection auto-wires DataSource properties
@SpringBootTest
@Testcontainers
class OrderServiceIntegrationTest {

    @Container
    @ServiceConnection                    // ← auto-configures spring.datasource.*
    static MySQLContainer<?> mysql =
        new MySQLContainer<>("mysql:8.3")
            .withDatabaseName("orderdb");

    // No @DynamicPropertySource needed! Spring Boot reads the container's
    // connection details automatically via the ServiceConnection contract.

    @Autowired
    private OrderService orderService;

    @Test
    void placeOrderPersistsToDatabase() {
        OrderRequest req = new OrderRequest("cust-99", List.of(new OrderItem("PROD-X", 1)));

        Order placed = orderService.placeOrder(req);

        assertThat(placed.getId()).isNotNull();
        assertThat(placed.getStatus()).isEqualTo(OrderStatus.PENDING);
    }
}

// Shared container definition — reuse across test classes
@Testcontainers
public class ContainerConfig {

    @Container
    @ServiceConnection
    static final MySQLContainer<?> MYSQL =
        new MySQLContainer<>("mysql:8.3").withDatabaseName("testdb");
}

// Any test class that needs the DB:
@SpringBootTest
@ImportTestcontainers(ContainerConfig.class)
class AnotherIntegrationTest {
    // Container is shared; not restarted for each class
}`
    }
  ],

  keyTakeaways: [
    "Testcontainers runs real Docker containers (MySQL, PostgreSQL, Kafka, etc.) during JUnit tests — no H2 fakes, no dialect mismatches.",
    "Annotate the test class with `@Testcontainers` and declare the container as a `static @Container` field for class-level sharing.",
    "`@DynamicPropertySource` overrides `spring.datasource.*` properties with the container's dynamic URL after startup.",
    "Spring Boot 3.1+ `@ServiceConnection` eliminates `@DynamicPropertySource` boilerplate by auto-configuring connection details.",
    "`@ImportTestcontainers` shares a single container definition across multiple test classes to reduce total startup time.",
    "Use `.withInitScript(\"schema.sql\")` on the container to run DDL on first startup, ensuring the schema matches your production migrations."
  ],

  practiceQuestions: [
    mcq(
      "testcontainers-mcq-1",
      "Why should the Testcontainers `@Container` field be declared as `static` in a JUnit 5 test class?",
      [
        "Static fields are required by the Docker API for container creation",
        "A static container is shared across all test methods in the class, avoiding a new container start per test",
        "Non-static containers cause a NullPointerException in Spring Boot tests",
        "Static fields prevent port conflicts between test methods"
      ],
      1,
      "Declaring the container `static` means it is started once for the entire test class and shared by all `@Test` methods, greatly reducing test execution time. A non-static container would start and stop for each individual test method."
    ),
    coding(
      "testcontainers-coding-1",
      "Write a `@SpringBootTest` integration test class that uses a `PostgreSQLContainer` (tag `16-alpine`) via `@DynamicPropertySource` to test that a `ProductRepository.save()` call persists a `Product` entity and assigns a non-null ID.",
      `@SpringBootTest
@Testcontainers
class ProductRepositoryTest {

    // TODO: declare static PostgreSQLContainer field with @Container

    // TODO: add @DynamicPropertySource method to configure spring.datasource.*

    @Autowired
    private ProductRepository productRepository;

    @Test
    void saveShouldAssignId() {
        // TODO: create and save a Product, assert ID is not null
    }
}`,
      `@SpringBootTest
@Testcontainers
class ProductRepositoryTest {

    @Container
    static PostgreSQLContainer<?> postgres =
        new PostgreSQLContainer<>("postgres:16-alpine")
            .withDatabaseName("productdb")
            .withUsername("testuser")
            .withPassword("testpass");

    @DynamicPropertySource
    static void configureProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url",      postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
        registry.add("spring.datasource.driver-class-name",
                     () -> "org.postgresql.Driver");
    }

    @Autowired
    private ProductRepository productRepository;

    @Test
    void saveShouldAssignId() {
        Product product = new Product("Wireless Keyboard", new BigDecimal("49.99"));

        Product saved = productRepository.save(product);

        assertThat(saved.getId()).isNotNull();
        assertThat(saved.getName()).isEqualTo("Wireless Keyboard");
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 8. Performance Testing
// ─────────────────────────────────────────────
const TOPIC_PERF_TESTING = {
  id: "performance-testing",
  title: "Performance Testing (JMeter / Gatling)",
  courseId: "spring-boot-advanced",
  section: "sba-testing-adv",
  prev: "testcontainers",
  next: "api-testing-adv",

  introduction:
    "Performance testing validates that a Spring Boot application meets its non-functional requirements under realistic load: " +
    "response time SLAs (e.g. p99 < 200 ms), throughput targets (e.g. 1000 RPS), and stability under sustained load. " +
    "Apache JMeter is a mature GUI-based tool that records test plans as XML; it supports HTTP, JDBC, JMS, and dozens of other protocols via plugins. " +
    "Gatling is a code-first alternative written in Scala with a fluent DSL — simulations are version-controlled Scala files, making them first-class citizens in a CI/CD pipeline. " +
    "Both tools can generate detailed HTML reports showing throughput, response time distribution, error rates, and active users over time. " +
    "Key performance test types include load tests (sustained expected load), stress tests (load beyond capacity to find the breaking point), " +
    "spike tests (sudden burst of traffic), and soak tests (moderate load over many hours to detect memory leaks). " +
    "Spring Boot's Actuator `/actuator/metrics` and Micrometer counters/timers are invaluable during performance tests — " +
    "correlate JMeter/Gatling charts with Grafana dashboards to pinpoint bottlenecks in thread pools, DB connections, or GC.",

  realWorldAnalogy: {
    title: "Road Load Testing Before a Bridge Opens",
    body:
      "Before a new bridge opens to the public, engineers conduct load tests: they drive heavy trucks across it, simulate rush-hour traffic, and apply loads well beyond the design maximum. " +
      "JMeter is the team that drives trucks (HTTP requests) across the bridge at a controlled rate and records strain gauge readings (response times, error rates). " +
      "Gatling is a more modern version of the same team that writes their test plan as a precise engineering specification (Scala DSL) so the test can be reproduced exactly by anyone, on any machine. " +
      "The HTML report is the structural health report: if the bridge starts sagging (p99 latency climbs) or cracks appear (5xx errors) at 800 RPS, " +
      "the engineers know the bridge needs reinforcement (thread pool tuning, DB index, caching) before it can handle production traffic."
  },

  conceptSteps: [
    {
      step: 1,
      title: "JMeter test plan — Thread Group and HTTP Sampler",
      explanation:
        "A JMeter test plan is the top-level container. Inside it, a Thread Group defines virtual users (threads), ramp-up time, and loop count. " +
        "An HTTP Request Sampler configures the target URL, method, headers, and body. " +
        "Listeners (Summary Report, Response Time Graph) collect and visualise results. " +
        "For CI/CD use the JMeter Maven Plugin or run JMeter in non-GUI mode with `jmeter -n -t plan.jmx -l results.jtl`.",
      code:
`<!-- JMeter test plan structure (plan.jmx) — conceptual XML -->
<?xml version="1.0" encoding="UTF-8"?>
<jmeterTestPlan version="1.2">
  <hashTree>
    <TestPlan testname="Order Service Load Test">
      <hashTree>

        <!-- Thread Group: 100 virtual users, 30s ramp-up, 300s duration -->
        <ThreadGroup testname="Order API Users"
                     num_threads="100"
                     ramp_time="30"
                     duration="300"
                     scheduler="true">
          <hashTree>

            <!-- HTTP defaults (shared across all samplers) -->
            <ConfigTestElement testclass="ConfigTestElement">
              <stringProp name="HTTPSampler.domain">localhost</stringProp>
              <stringProp name="HTTPSampler.port">8080</stringProp>
              <stringProp name="HTTPSampler.protocol">http</stringProp>
            </ConfigTestElement>

            <!-- Sampler 1: POST /api/v1/orders -->
            <HTTPSamplerProxy testname="Place Order"
                              method="POST"
                              path="/api/v1/orders">
              <elementProp name="HTTPsampler.Arguments">
                <collectionProp>
                  <elementProp>
                    <stringProp name="Argument.value">
                      {"customerId":"cust-\${__Random(1,1000)}","items":[{"productId":"PROD-A","qty":1}]}
                    </stringProp>
                    <stringProp name="Argument.contentType">application/json</stringProp>
                  </elementProp>
                </collectionProp>
              </elementProp>
            </HTTPSamplerProxy>

            <!-- Assertion: response time < 500ms -->
            <DurationAssertion testname="Max 500ms">
              <longProp name="DurationAssertion.duration">500</longProp>
            </DurationAssertion>

            <!-- Listener: write results to file -->
            <ResultCollector testname="Summary Report" filename="results.jtl"/>
          </hashTree>
        </ThreadGroup>
      </hashTree>
    </TestPlan>
  </hashTree>
</jmeterTestPlan>

# Run in non-GUI mode (for CI):
# jmeter -n -t plan.jmx -l results.jtl -e -o report-html/`
    },
    {
      step: 2,
      title: "Gatling simulation — code-first load test with rampUsers",
      explanation:
        "A Gatling simulation is a Scala class extending `Simulation`. " +
        "The `scenario` DSL defines a chain of HTTP actions. " +
        "`setUp()` assigns virtual user injection profiles: `atOnceUsers(n)` for spike tests, `rampUsers(n).over(duration)` for gradual ramp-up, " +
        "and `constantUsersPerSec(rate).during(duration)` for sustained load. " +
        "Assertions in `setUp()` make the simulation fail the CI build if SLAs are breached.",
      code:
`// src/gatling/scala/simulations/OrderServiceSimulation.scala
import io.gatling.core.Predef._
import io.gatling.http.Predef._
import scala.concurrent.duration._

class OrderServiceSimulation extends Simulation {

  val httpProtocol = http
    .baseUrl("http://localhost:8080")
    .acceptHeader("application/json")
    .contentTypeHeader("application/json")
    .userAgentHeader("Gatling/3.10")

  val orderFeeder = Iterator.continually(
    Map("customerId" -> s"cust-\${scala.util.Random.nextInt(1000)}")
  )

  val placeOrderScenario = scenario("Place Order")
    .feed(orderFeeder)
    .exec(
      http("POST /api/v1/orders")
        .post("/api/v1/orders")
        .body(StringBody(
          """{"customerId":"\${customerId}","items":[{"productId":"PROD-A","qty":1}]}"""
        ))
        .check(status.is(201))
        .check(jsonPath("$.id").exists)
        .check(responseTimeInMillis.lte(500))   // fail individual request if > 500ms
    )

  setUp(
    placeOrderScenario.inject(
      rampUsers(200).over(30.seconds),           // ramp from 0 to 200 users over 30s
      constantUsersPerSec(50).during(2.minutes)  // then hold 50 new users/sec for 2 min
    )
  ).protocols(httpProtocol)
   .assertions(
     global.responseTime.percentile(99).lt(500),   // p99 < 500ms
     global.successfulRequests.percent.gte(99.0),  // error rate < 1%
     global.requestsPerSec.gte(100.0)              // throughput >= 100 RPS
   )
}

// Run: mvn gatling:test  (with gatling-maven-plugin configured)`
    },
    {
      step: 3,
      title: "Correlating performance results with Spring Boot Actuator",
      explanation:
        "While JMeter or Gatling applies load, observe your Spring Boot application's internals using Actuator endpoints or a Grafana dashboard. " +
        "Key metrics to watch: Hikari connection pool active/pending counts, JVM heap and GC pauses, thread pool queue depth (if using async), and HTTP request latency percentiles. " +
        "Identifying which internal resource saturates first points directly to the bottleneck.",
      code:
`# Useful Actuator checks during a load test:

# HTTP request metrics (rate, latency by URI):
GET http://localhost:8081/actuator/metrics/http.server.requests

# HikariCP connection pool:
GET http://localhost:8081/actuator/metrics/hikaricp.connections.active
GET http://localhost:8081/actuator/metrics/hikaricp.connections.pending

# JVM heap usage:
GET http://localhost:8081/actuator/metrics/jvm.memory.used?tag=area:heap

# Useful PromQL queries in Grafana during the test:
# p99 HTTP latency
histogram_quantile(0.99, sum(rate(http_server_requests_seconds_bucket[30s])) by (le, uri))

# Error rate
sum(rate(http_server_requests_seconds_count{status=~"5.."}[30s]))
  / sum(rate(http_server_requests_seconds_count[30s])) * 100

# Thread pool queue depth (if using @Async with ThreadPoolTaskExecutor):
# spring_executor_queue_size{name="taskExecutor"}

# --- Tuning levers ---
# Too many DB connection timeouts?  →  Increase spring.datasource.hikari.maximum-pool-size
# High GC pause rate?              →  Increase -Xmx or switch to ZGC (-XX:+UseZGC)
# HTTP thread exhaustion?          →  Increase server.tomcat.threads.max (default 200)`
    }
  ],

  keyTakeaways: [
    "JMeter uses a GUI-designed XML test plan; run headlessly in CI with `jmeter -n -t plan.jmx -l results.jtl -e -o report/`.",
    "Gatling simulations are Scala code; `rampUsers(n).over(duration)` and `constantUsersPerSec(rate)` define injection profiles.",
    "Gatling `assertions()` (p99 latency, success %, RPS) make the build fail automatically when SLAs are breached — perfect for CI gates.",
    "Watch HikariCP pool, JVM heap, and GC metrics in Grafana while load runs to identify which resource saturates first.",
    "Four test types: load (expected volume), stress (beyond capacity), spike (sudden burst), soak (extended duration for leak detection).",
    "Always run performance tests in an environment that mirrors production (same JVM flags, DB size, network latency)."
  ],

  practiceQuestions: [
    mcq(
      "perf-testing-mcq-1",
      "In a Gatling simulation, which injection profile gradually increases virtual users from 0 to a target over a specified duration?",
      [
        "atOnceUsers(n)",
        "constantUsersPerSec(rate).during(duration)",
        "rampUsers(n).over(duration)",
        "heavisideUsers(n).over(duration)"
      ],
      2,
      "`rampUsers(n).over(duration)` linearly increases the number of virtual users from 0 to `n` over the given duration — ideal for simulating a gradual traffic increase. `atOnceUsers(n)` injects all `n` users simultaneously (spike). `constantUsersPerSec(rate)` adds new users at a fixed rate per second."
    ),
    coding(
      "perf-testing-coding-1",
      "Write a minimal Gatling simulation class `HealthCheckSimulation` that sends `GET /actuator/health` requests using 50 users ramped over 10 seconds, asserts that the status code is 200, and adds a global assertion that the p95 response time is less than 100 ms.",
      `import io.gatling.core.Predef._
import io.gatling.http.Predef._
import scala.concurrent.duration._

class HealthCheckSimulation extends Simulation {

  // TODO: define httpProtocol with baseUrl http://localhost:8080

  // TODO: define scenario that GETs /actuator/health and checks status 200

  // TODO: setUp with rampUsers(50).over(10 seconds) and p95 < 100ms assertion
}`,
      `import io.gatling.core.Predef._
import io.gatling.http.Predef._
import scala.concurrent.duration._

class HealthCheckSimulation extends Simulation {

  val httpProtocol = http
    .baseUrl("http://localhost:8080")
    .acceptHeader("application/json")

  val healthScenario = scenario("Health Check")
    .exec(
      http("GET /actuator/health")
        .get("/actuator/health")
        .check(status.is(200))
    )

  setUp(
    healthScenario.inject(
      rampUsers(50).over(10.seconds)
    )
  ).protocols(httpProtocol)
   .assertions(
     global.responseTime.percentile(95).lt(100)
   )
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 9. Advanced API Testing (REST Assured)
// ─────────────────────────────────────────────
const TOPIC_API_TESTING_ADV = {
  id: "api-testing-adv",
  title: "Advanced API Testing with REST Assured",
  courseId: "spring-boot-advanced",
  section: "sba-testing-adv",
  prev: "performance-testing",
  next: "spring-webflux",

  introduction:
    "REST Assured is a Java DSL for testing RESTful web services that integrates naturally with JUnit 5 and Spring Boot. " +
    "Its `given().when().then()` syntax reads like plain English, making test intent clear to reviewers who are not familiar with the underlying HTTP mechanics. " +
    "REST Assured supports JSON path and XML path assertions, request specification reuse, OAuth2 / JWT authentication helpers, " +
    "multipart form data, file upload, and response schema validation against JSON Schema files. " +
    "In a Spring Boot context you typically use REST Assured with `@SpringBootTest(webEnvironment = RANDOM_PORT)` to start the full application on a random port, " +
    "then configure `RestAssured.baseURI` and `RestAssured.port` in a `@BeforeAll` or `@BeforeEach` method. " +
    "This gives you end-to-end confidence that your controllers, filters, security configuration, and JSON serialisation all work together correctly — " +
    "a level of assurance that unit tests with `MockMvc` cannot provide.",

  realWorldAnalogy: {
    title: "Quality Inspector with a Standardised Checklist",
    body:
      "Unit tests are like checking each factory component in isolation on a workbench. " +
      "REST Assured API tests are the quality inspector who walks up to the finished product on the shipping dock and runs through a standardised checklist: " +
      "'Does it power on? (status 200) Does the display show the right text? (JSON path assertion) Does the lock engage correctly? (authentication check)'. " +
      "The `given().when().then()` DSL is the checklist form — each section is a column: *Given* (what I set up: headers, body, auth), " +
      "*When* (what I do: POST to /api/v1/orders), *Then* (what I expect: 201 Created, orderId present, status PENDING). " +
      "The checklist is version-controlled alongside the product so any future change that breaks a checkbox fails the inspection immediately."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Project setup and base configuration",
      explanation:
        "Add the REST Assured dependency scoped to `test`. " +
        "Annotate your test class with `@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)` to start the full server. " +
        "Inject `@LocalServerPort` and configure `RestAssured.port` in `@BeforeAll` so all tests target the correct URL.",
      code:
`<!-- pom.xml -->
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>rest-assured</artifactId>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>json-path</artifactId>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>json-schema-validator</artifactId>
    <scope>test</scope>
</dependency>

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class OrderApiTest {

    @LocalServerPort
    int port;

    @BeforeEach
    void setUp() {
        RestAssured.baseURI = "http://localhost";
        RestAssured.port    = port;
        RestAssured.basePath = "/api/v1";
        // Enable detailed logging on test failure only:
        RestAssured.enableLoggingOfRequestAndResponseIfValidationFails();
    }
}`
    },
    {
      step: 2,
      title: "given().when().then() — JSON path assertions",
      explanation:
        "The REST Assured DSL is split into three phases: " +
        "`given()` sets up the request (headers, body, auth, query params); " +
        "`when()` performs the HTTP operation (GET, POST, PUT, DELETE); " +
        "`then()` validates the response (status code, headers, JSON path expressions). " +
        "JSON path expressions use dot-notation for nested fields and bracket notation for arrays.",
      code:
`@Test
void placeOrderReturns201WithOrderId() {
    String requestBody = """
        {
            "customerId": "cust-001",
            "items": [
                { "productId": "PROD-A", "quantity": 2 }
            ]
        }
        """;

    given()
        .contentType(ContentType.JSON)
        .body(requestBody)
    .when()
        .post("/orders")
    .then()
        .statusCode(201)
        .header("Location", containsString("/api/v1/orders/"))
        .body("id",              notNullValue())
        .body("status",          equalTo("PENDING"))
        .body("customerId",      equalTo("cust-001"))
        .body("items",           hasSize(1))
        .body("items[0].productId", equalTo("PROD-A"))
        .body("items[0].quantity",  equalTo(2))
        .body("createdAt",       notNullValue());
}

@Test
void getOrderByIdReturnsCorrectOrder() {
    // First create an order, then retrieve it
    String orderId =
        given()
            .contentType(ContentType.JSON)
            .body("""{"customerId":"cust-002","items":[{"productId":"PROD-B","quantity":1}]}""")
        .when()
            .post("/orders")
        .then()
            .statusCode(201)
            .extract().path("id");   // extract the generated ID

    given()
    .when()
        .get("/orders/{id}", orderId)
    .then()
        .statusCode(200)
        .body("id",         equalTo(orderId))
        .body("customerId", equalTo("cust-002"));
}

@Test
void getOrderNotFoundReturns404() {
    given()
    .when()
        .get("/orders/{id}", "nonexistent-id")
    .then()
        .statusCode(404)
        .body("error",  equalTo("NOT_FOUND"))
        .body("message", containsString("nonexistent-id"));
}`
    },
    {
      step: 3,
      title: "Authentication — JWT Bearer and RequestSpecification reuse",
      explanation:
        "For secured endpoints, obtain a JWT token in `@BeforeAll` and attach it as a Bearer token. " +
        "A `RequestSpecification` bundles common headers (auth, content-type) so you don't repeat them in every test. " +
        "JSON Schema validation (`matchesJsonSchemaInClasspath`) asserts the entire response shape conforms to a schema file.",
      code:
`@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class SecuredOrderApiTest {

    @LocalServerPort
    int port;

    RequestSpecification authSpec;

    @BeforeEach
    void setUp() {
        RestAssured.port = port;

        // 1. Obtain JWT token from the auth endpoint
        String token =
            given()
                .contentType(ContentType.JSON)
                .body("""{"username":"testuser","password":"testpass"}""")
            .when()
                .post("/api/auth/login")
            .then()
                .statusCode(200)
                .extract().path("accessToken");

        // 2. Build a reusable RequestSpecification with the Bearer token
        authSpec = new RequestSpecBuilder()
            .setBaseUri("http://localhost")
            .setPort(port)
            .setBasePath("/api/v1")
            .setContentType(ContentType.JSON)
            .addHeader("Authorization", "Bearer " + token)
            .build();
    }

    @Test
    void authenticatedUserCanPlaceOrder() {
        given(authSpec)
            .body("""{"customerId":"cust-003","items":[{"productId":"PROD-C","quantity":1}]}""")
        .when()
            .post("/orders")
        .then()
            .statusCode(201)
            .body(matchesJsonSchemaInClasspath("schemas/order-response-schema.json"));
    }

    @Test
    void unauthenticatedRequestReturns401() {
        given()
            .port(port)
            .contentType(ContentType.JSON)
            .body("""{"customerId":"cust-x","items":[{"productId":"PROD-D","quantity":1}]}""")
        .when()
            .post("/api/v1/orders")
        .then()
            .statusCode(401);
    }
}

// src/test/resources/schemas/order-response-schema.json
// {
//   "\$schema": "http://json-schema.org/draft-07/schema",
//   "type": "object",
//   "required": ["id", "customerId", "status", "items", "createdAt"],
//   "properties": {
//     "id":         { "type": "string" },
//     "customerId": { "type": "string" },
//     "status":     { "type": "string", "enum": ["PENDING","CONFIRMED","CANCELLED"] },
//     "items":      { "type": "array",  "minItems": 1 },
//     "createdAt":  { "type": "string", "format": "date-time" }
//   }
// }`
    }
  ],

  keyTakeaways: [
    "Add `rest-assured` to `test` scope and use `@SpringBootTest(webEnvironment = RANDOM_PORT)` + `@LocalServerPort` to target the live server.",
    "`given().when().then()` maps directly to request setup, HTTP action, and response assertion — making tests self-documenting.",
    "JSON path expressions (`.body(\"items[0].productId\", equalTo(\"PROD-A\"))`) validate deeply nested response fields without manual parsing.",
    "`.extract().path(\"id\")` captures a value from one response to use in subsequent requests — essential for chained API workflows.",
    "`RequestSpecBuilder` bundles auth headers and base URL into a reusable spec, eliminating repetition across test methods.",
    "`matchesJsonSchemaInClasspath(\"schema.json\")` validates the entire response shape against a JSON Schema file for contract testing."
  ],

  practiceQuestions: [
    mcq(
      "api-testing-adv-mcq-1",
      "In REST Assured, how do you extract a field value from a response to use in a subsequent request?",
      [
        ".body(\"field\", equalTo(value))",
        ".extract().path(\"field\")",
        ".jsonPath().getString(\"field\")",
        ".response().getBody().asString()"
      ],
      1,
      "`.extract().path(\"field\")` in the `then()` block extracts a named JSON path value from the response and returns it as a Java type (String, Integer, etc.) for use in subsequent statements. `.body()` is for assertions, not extraction."
    ),
    coding(
      "api-testing-adv-coding-1",
      "Write a REST Assured test `createAndDeleteProduct` that: (1) POSTs to `/api/v1/products` with `{\"name\":\"Keyboard\",\"price\":49.99}` and asserts 201 + non-null `id`; (2) extracts the `id`; (3) DELETEs `/api/v1/products/{id}` and asserts 204; (4) GETs the same URL and asserts 404.",
      `@Test
void createAndDeleteProduct() {
    // Step 1 & 2: POST and extract id
    // TODO

    // Step 3: DELETE and assert 204
    // TODO

    // Step 4: GET and assert 404
    // TODO
}`,
      `@Test
void createAndDeleteProduct() {
    // Step 1 & 2: create product and extract generated ID
    String productId =
        given()
            .contentType(ContentType.JSON)
            .body("""{"name":"Keyboard","price":49.99}""")
        .when()
            .post("/api/v1/products")
        .then()
            .statusCode(201)
            .body("id", notNullValue())
            .extract().path("id");

    // Step 3: delete the product
    given()
    .when()
        .delete("/api/v1/products/{id}", productId)
    .then()
        .statusCode(204);

    // Step 4: confirm it is gone
    given()
    .when()
        .get("/api/v1/products/{id}", productId)
    .then()
        .statusCode(404);
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const SB_ADV_PART3A = {
  "spring-boot-advanced::sba-monitoring::actuator": TOPIC_ACTUATOR,
  "spring-boot-advanced::sba-monitoring::prometheus": TOPIC_PROMETHEUS,
  "spring-boot-advanced::sba-monitoring::grafana": TOPIC_GRAFANA,
  "spring-boot-advanced::sba-monitoring::centralized-logging": TOPIC_CENTRALIZED_LOGGING,
  "spring-boot-advanced::sba-api-docs::swagger-openapi": TOPIC_SWAGGER_OPENAPI,
  "spring-boot-advanced::sba-api-docs::api-versioning": TOPIC_API_VERSIONING,
  "spring-boot-advanced::sba-testing-adv::testcontainers": TOPIC_TESTCONTAINERS,
  "spring-boot-advanced::sba-testing-adv::performance-testing": TOPIC_PERF_TESTING,
  "spring-boot-advanced::sba-testing-adv::api-testing-adv": TOPIC_API_TESTING_ADV,
};
