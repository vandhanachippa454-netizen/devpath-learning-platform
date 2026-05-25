// topicsSpringBootAdvanced_part2b.js — Spring Boot Advanced: Sections 6–7
const mcq = (id, q, opts, ans, exp) => ({ type:"mcq", id, question:q, options:opts, answer:ans, explanation:exp });
const coding = (id, q, starter, solution) => ({ type:"coding", id, question:q, starterCode:starter, sampleSolution:solution });

// ─────────────────────────────────────────────
// SECTION 6 — sba-docker
// ─────────────────────────────────────────────

// 1. Dockerizing Spring Boot
// ─────────────────────────────────────────────
const TOPIC_DOCKERIZING_SB = {
  id: "dockerizing-spring-boot",
  title: "Dockerizing Spring Boot",
  courseId: "spring-boot-advanced",
  section: "sba-docker",
  prev: "event-driven-arch",
  next: "docker-compose",

  introduction:
    "Containerizing a Spring Boot application with Docker turns your JAR into a portable, reproducible artifact that runs identically in every environment. " +
    "A multi-stage Dockerfile is the recommended approach: the first stage compiles and packages the application using a full JDK image, while the second stage copies only the JAR into a slim JRE image, keeping the final image small and free of build tools. " +
    "Eclipse Temurin (formerly AdoptOpenJDK) is the community-recommended OpenJDK distribution for Docker. " +
    "Once built, the image is tagged and pushed to a registry (Docker Hub, ECR, GCR) so any host can pull and run it without needing the source code or a local Maven installation.",

  realWorldAnalogy: {
    title: "Shipping a Product in a Standard Container",
    body:
      "Before shipping containers, every port loaded cargo differently — ropes here, pallets there. Docker is the standard shipping container for software. " +
      "Your Spring Boot app is the goods; the Dockerfile is the packing manifest that says exactly how to load the container; the docker build command seals it; and docker run delivers it to any port (server) in the world. " +
      "The multi-stage build is like having a factory floor (JDK stage) that assembles the product and then hands only the finished item — not the tools — to the shipping container (JRE stage)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Multi-Stage Dockerfile",
      explanation:
        "Stage 1 (build) uses a full JDK image to run Maven and produce the fat JAR. " +
        "Stage 2 (runtime) starts fresh from a slim JRE image and copies only the JAR from the first stage. " +
        "This pattern reduces the final image size from ~500 MB to ~180 MB by excluding Maven, source files, and the JDK compiler.",
      code:
`# Stage 1 — build the JAR
FROM eclipse-temurin:21-jdk AS build
WORKDIR /workspace

# Copy pom and download dependencies first (layer cache optimisation)
COPY pom.xml .
RUN mvn dependency:go-offline -q

# Copy source and package (skip tests — they run in CI)
COPY src ./src
RUN mvn package -DskipTests

# Stage 2 — minimal runtime image
FROM eclipse-temurin:21-jre
WORKDIR /app

# Copy only the fat JAR from the build stage
COPY --from=build /workspace/target/*.jar app.jar

# Expose the default Spring Boot port
EXPOSE 8080

# JVM tuning: respect container CPU/memory limits
ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-jar", "app.jar"]`
    },
    {
      step: 2,
      title: "Building and Tagging the Image",
      explanation:
        "docker build reads the Dockerfile and produces a local image. " +
        "The -t flag sets the image name and tag. " +
        "Best practice: tag with both a semantic version and 'latest' so pipelines can pin a specific version while operators can pull the newest release.",
      code:
`# Build from the project root (where Dockerfile lives)
docker build -t myorg/spring-demo:1.0.0 .
docker tag  myorg/spring-demo:1.0.0 myorg/spring-demo:latest

# Push to Docker Hub (requires docker login first)
docker push myorg/spring-demo:1.0.0
docker push myorg/spring-demo:latest

# Inspect the image layers to verify size reduction
docker history myorg/spring-demo:1.0.0`
    },
    {
      step: 3,
      title: "Running the Container",
      explanation:
        "docker run pulls the image (if not local), creates a container, and starts the process. " +
        "-p maps a host port to the container port. " +
        "-e injects environment variables that override application.properties values at runtime. " +
        "--name gives the container a stable reference for logs and exec commands.",
      code:
`# Run with port mapping and environment overrides
docker run --name spring-demo \\
  -p 8080:8080 \\
  -e SPRING_DATASOURCE_URL=jdbc:mysql://db:3306/demo \\
  -e SPRING_DATASOURCE_PASSWORD=secret \\
  -d myorg/spring-demo:1.0.0

# Tail logs
docker logs -f spring-demo

# Exec into running container for debugging
docker exec -it spring-demo sh

# Stop and remove
docker stop spring-demo && docker rm spring-demo`
    }
  ],

  keyTakeaways: [
    "Multi-stage builds separate compile-time (JDK) and runtime (JRE) concerns, minimising the final image footprint.",
    "COPY pom.xml + dependency:go-offline before copying source code exploits Docker layer caching to speed up rebuilds.",
    "Eclipse Temurin 21 is the recommended base image for Java 21 LTS applications.",
    "UseContainerSupport ensures the JVM reads CPU and memory limits from cgroup metadata instead of the host spec.",
    "Environment variables passed with -e at runtime override any hardcoded application.properties values."
  ],

  practiceQuestions: [
    mcq(
      "dockerizing-sb-mcq1",
      "What is the primary benefit of a multi-stage Docker build for a Spring Boot application?",
      [
        "It runs the application faster at runtime",
        "It reduces the final image size by excluding the JDK and build tools",
        "It automatically pushes the image to Docker Hub",
        "It enables hot-reload inside the container"
      ],
      1,
      "The second stage copies only the compiled JAR into a slim JRE image, discarding Maven, source files, and the JDK compiler — typically cutting image size by 60–70 %."
    ),
    coding(
      "dockerizing-sb-coding1",
      "Write a two-stage Dockerfile for a Spring Boot app that uses Java 21. Stage 1 should run 'mvn package -DskipTests' and stage 2 should use eclipse-temurin:21-jre and set the ENTRYPOINT to run app.jar.",
      `# Stage 1
FROM eclipse-temurin:21-jdk AS build
WORKDIR /workspace
# TODO: copy pom.xml, run dependency:go-offline, copy src, run mvn package

# Stage 2
FROM eclipse-temurin:21-jre
WORKDIR /app
# TODO: copy JAR from build stage, expose 8080, set ENTRYPOINT`,
      `# Stage 1 — build
FROM eclipse-temurin:21-jdk AS build
WORKDIR /workspace
COPY pom.xml .
RUN mvn dependency:go-offline -q
COPY src ./src
RUN mvn package -DskipTests

# Stage 2 — runtime
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /workspace/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-jar", "app.jar"]`
    )
  ]
};

// ─────────────────────────────────────────────
// 2. Docker Compose
// ─────────────────────────────────────────────
const TOPIC_DOCKER_COMPOSE = {
  id: "docker-compose",
  title: "Docker Compose",
  courseId: "spring-boot-advanced",
  section: "sba-docker",
  prev: "dockerizing-spring-boot",
  next: "cicd-basics",

  introduction:
    "Docker Compose orchestrates multiple containers as a single application stack defined in a YAML file. " +
    "For a typical Spring Boot project you define three services: the application, a MySQL database, and a Redis cache. " +
    "Compose handles networking (all services share a user-defined bridge network), volume persistence, dependency ordering via depends_on with health-check conditions, and environment-variable injection from a .env file. " +
    "docker compose up -d starts the entire stack in detached mode; docker compose down tears it down cleanly.",

  realWorldAnalogy: {
    title: "A Restaurant Kitchen with Separate Stations",
    body:
      "Imagine a restaurant where the grill, the salad station, and the drinks bar are three separate teams (containers). " +
      "Docker Compose is the restaurant manager who coordinates all three: ensures the grill (MySQL) is hot before the waiter (Spring Boot) takes orders, makes sure the drinks bar (Redis) is stocked, routes tickets between stations over a shared intercom (Docker network), and stores mise-en-place ingredients in a shared fridge (named volume) that survives a shift change."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Service Definitions: App, MySQL, Redis",
      explanation:
        "Each top-level key under 'services' is a container. " +
        "'image' specifies a pre-built image; 'build' points to a local Dockerfile. " +
        "'environment' injects runtime variables — sensitive values like passwords are read from a .env file using the \${VAR} syntax so they never appear in the committed YAML. " +
        "'depends_on' with service_healthy ensures the app waits for the database health-check to pass before starting.",
      code:
`# docker-compose.yml
version: "3.9"

services:

  app:
    build: .
    container_name: spring-demo-app
    ports:
      - "8080:8080"
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://mysql:3306/demodb
      SPRING_DATASOURCE_USERNAME: \${MYSQL_USER}
      SPRING_DATASOURCE_PASSWORD: \${MYSQL_PASSWORD}
      SPRING_REDIS_HOST: redis
      SPRING_REDIS_PORT: 6379
    depends_on:
      mysql:
        condition: service_healthy
      redis:
        condition: service_started
    networks:
      - backend

  mysql:
    image: mysql:8.0
    container_name: spring-demo-mysql
    environment:
      MYSQL_ROOT_PASSWORD: \${MYSQL_ROOT_PASSWORD}
      MYSQL_DATABASE: demodb
      MYSQL_USER: \${MYSQL_USER}
      MYSQL_PASSWORD: \${MYSQL_PASSWORD}
    volumes:
      - mysql-data:/var/lib/mysql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - backend

  redis:
    image: redis:7-alpine
    container_name: spring-demo-redis
    volumes:
      - redis-data:/data
    networks:
      - backend

volumes:
  mysql-data:
  redis-data:

networks:
  backend:
    driver: bridge`
    },
    {
      step: 2,
      title: "Environment File and Secrets",
      explanation:
        "A .env file in the same directory as docker-compose.yml is automatically loaded by Compose. " +
        "Variables defined there substitute \${VAR} placeholders in the YAML without exposing secrets in version control. " +
        "Add .env to .gitignore and commit a .env.example with placeholder values for team members.",
      code:
`# .env  (NOT committed — add to .gitignore)
MYSQL_ROOT_PASSWORD=supersecretroot
MYSQL_USER=appuser
MYSQL_PASSWORD=apppass123

# .env.example  (committed as documentation)
MYSQL_ROOT_PASSWORD=change_me
MYSQL_USER=appuser
MYSQL_PASSWORD=change_me`
    },
    {
      step: 3,
      title: "Common Compose Commands",
      explanation:
        "docker compose up builds (if needed) and starts all services. " +
        "--build forces a rebuild of the app image even if nothing changed. " +
        "docker compose logs -f streams logs from all services. " +
        "docker compose down removes containers and networks; -v also removes named volumes (destructive — clears DB data).",
      code:
`# Start the full stack (detached)
docker compose up -d

# Force rebuild of the app image
docker compose up -d --build

# Stream all service logs
docker compose logs -f

# Restart only the app service
docker compose restart app

# Scale the app to 3 replicas (requires no host port mapping)
docker compose up -d --scale app=3

# Stop and remove containers + networks (keep volumes)
docker compose down

# Stop and remove everything including volumes (DESTROYS DB DATA)
docker compose down -v`
    }
  ],

  keyTakeaways: [
    "Docker Compose defines a multi-container application as a single declarative YAML file.",
    "Use depends_on with service_healthy to enforce correct startup order — service_started only waits for the process, not for readiness.",
    "Sensitive values belong in a .env file referenced with \${VAR}; never hardcode passwords in docker-compose.yml.",
    "Named volumes persist data across container restarts; docker compose down -v destroys them.",
    "All services share the user-defined bridge network and can reach each other by service name as the hostname."
  ],

  practiceQuestions: [
    mcq(
      "docker-compose-mcq1",
      "In a docker-compose.yml, which 'depends_on' condition ensures the app waits for the MySQL container to finish its healthcheck before starting?",
      [
        "condition: service_started",
        "condition: service_healthy",
        "condition: service_ready",
        "condition: service_running"
      ],
      1,
      "'service_healthy' waits until the healthcheck defined for the dependency reports healthy. 'service_started' merely waits for the container process to start, not for the application inside to be ready."
    ),
    coding(
      "docker-compose-coding1",
      "Write a minimal docker-compose.yml that defines two services: 'app' (build from current directory, port 8080) and 'postgres' (image postgres:15, with POSTGRES_PASSWORD read from \${DB_PASSWORD}, and a named volume 'pgdata'). Both should share a network called 'appnet'.",
      `version: "3.9"
services:
  app:
    # TODO
  postgres:
    # TODO
volumes:
  # TODO
networks:
  # TODO`,
      `version: "3.9"
services:
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/demo
      SPRING_DATASOURCE_PASSWORD: \${DB_PASSWORD}
    depends_on:
      postgres:
        condition: service_healthy
    networks:
      - appnet

  postgres:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - appnet

volumes:
  pgdata:

networks:
  appnet:
    driver: bridge`
    )
  ]
};

// ─────────────────────────────────────────────
// 3. CI/CD Basics
// ─────────────────────────────────────────────
const TOPIC_CICD_BASICS = {
  id: "cicd-basics",
  title: "CI/CD Basics",
  courseId: "spring-boot-advanced",
  section: "sba-docker",
  prev: "docker-compose",
  next: "deployment-cloud",

  introduction:
    "Continuous Integration (CI) automatically compiles, tests, and lints code on every push. " +
    "Continuous Delivery/Deployment (CD) then packages the verified artefact and releases it to a target environment without manual steps. " +
    "GitHub Actions is the most popular CI/CD platform for open-source and GitHub-hosted Spring Boot projects. " +
    "A workflow YAML file in .github/workflows/ defines jobs that run on hosted runners; each job is a sequence of steps that use actions (pre-built plugins) or shell commands. " +
    "A typical Spring Boot pipeline has three jobs: build-and-test (Maven), docker-build-push (build image and push to Docker Hub), and deploy (trigger a rolling restart on the target environment).",

  realWorldAnalogy: {
    title: "An Automated Car Assembly Line with a Quality Gate",
    body:
      "CI is the conveyor belt that picks up every new part (commit), runs it through automated quality checks (tests), and rejects faulty parts before they reach the next station. " +
      "CD is the rest of the assembly line: packaging (Docker build), labelling (tagging), loading onto the truck (push to registry), and delivering to the showroom (deploy). " +
      "The GitHub Actions workflow is the blueprint that programs every robot on the line — no human needs to be present for a routine release."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Build and Test Job",
      explanation:
        "The 'build' job checks out the code, sets up JDK 21, caches the Maven local repository to avoid re-downloading dependencies, and runs the full test suite with mvn verify. " +
        "Secrets like Docker Hub credentials are stored in GitHub Secrets (Settings → Secrets → Actions) and injected as environment variables — they are never visible in logs.",
      code:
`# .github/workflows/ci-cd.yml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    name: Build & Test
    runs-on: ubuntu-latest

    steps:
      - name: Checkout source
        uses: actions/checkout@v4

      - name: Set up JDK 21
        uses: actions/setup-java@v4
        with:
          java-version: '21'
          distribution: 'temurin'
          cache: maven

      - name: Run tests
        run: mvn verify --batch-mode --no-transfer-progress

      - name: Upload test report
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: surefire-reports
          path: target/surefire-reports/`
    },
    {
      step: 2,
      title: "Docker Build and Push Job",
      explanation:
        "The 'docker-build' job depends on the 'build' job so it only runs when tests pass. " +
        "It uses docker/login-action to authenticate with Docker Hub using credentials stored in GitHub Secrets. " +
        "docker/metadata-action generates tags automatically based on the Git ref (branch name, tag, SHA). " +
        "docker/build-push-action builds the multi-stage Dockerfile and pushes to the registry in one step, with BuildKit layer caching for fast rebuilds.",
      code:
`  docker-build:
    name: Docker Build & Push
    runs-on: ubuntu-latest
    needs: build          # only run if tests passed

    steps:
      - uses: actions/checkout@v4

      - name: Log in to Docker Hub
        uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKERHUB_USERNAME }}
          password: \${{ secrets.DOCKERHUB_TOKEN }}

      - name: Extract metadata
        id: meta
        uses: docker/metadata-action@v5
        with:
          images: \${{ secrets.DOCKERHUB_USERNAME }}/spring-demo
          tags: |
            type=sha,prefix=sha-
            type=ref,event=branch
            type=semver,pattern={{version}}

      - name: Build and push
        uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: \${{ steps.meta.outputs.tags }}
          cache-from: type=gha
          cache-to:   type=gha,mode=max`
    },
    {
      step: 3,
      title: "Deploy Job",
      explanation:
        "The 'deploy' job runs only on pushes to main (not on pull-request runs) and depends on docker-build. " +
        "It SSHs into the target server and runs docker pull + docker compose up to perform a rolling restart without downtime. " +
        "The server's SSH private key is stored as a GitHub Secret; appleboy/ssh-action handles the connection.",
      code:
`  deploy:
    name: Deploy to Production
    runs-on: ubuntu-latest
    needs: docker-build
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'

    steps:
      - name: Deploy via SSH
        uses: appleboy/ssh-action@v1
        with:
          host:     \${{ secrets.PROD_HOST }}
          username: \${{ secrets.PROD_USER }}
          key:      \${{ secrets.PROD_SSH_KEY }}
          script: |
            cd /opt/spring-demo
            docker compose pull app
            docker compose up -d --no-deps app
            docker image prune -f`
    }
  ],

  keyTakeaways: [
    "CI catches regressions early by running tests on every push, reducing integration risk.",
    "Use 'needs' to enforce job ordering — the deploy job should never run if tests fail.",
    "Store all credentials (Docker Hub token, SSH key) in GitHub Secrets, never in the workflow YAML.",
    "docker/build-push-action with BuildKit GHA cache dramatically speeds up Docker builds in CI.",
    "The 'if' condition on the deploy job restricts deployments to the main branch, preventing accidental releases from feature branches."
  ],

  practiceQuestions: [
    mcq(
      "cicd-mcq1",
      "In a GitHub Actions workflow, which field prevents the 'deploy' job from running if the 'build' job fails?",
      [
        "if: success()",
        "needs: build",
        "depends: build",
        "require: build"
      ],
      1,
      "The 'needs' field declares a job dependency. If the referenced job fails, GitHub Actions marks dependent jobs as skipped by default, preventing a broken build from being deployed."
    ),
    coding(
      "cicd-coding1",
      "Write a GitHub Actions job called 'build' that: checks out the code, sets up Java 21 (temurin), caches Maven dependencies, and runs 'mvn verify'.",
      `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      # TODO: checkout, setup-java with cache, run mvn verify`,
      `jobs:
  build:
    name: Build & Test
    runs-on: ubuntu-latest
    steps:
      - name: Checkout source
        uses: actions/checkout@v4

      - name: Set up JDK 21
        uses: actions/setup-java@v4
        with:
          java-version: '21'
          distribution: 'temurin'
          cache: maven

      - name: Build and verify
        run: mvn verify --batch-mode --no-transfer-progress`
    )
  ]
};

// ─────────────────────────────────────────────
// 4. Cloud Deployment
// ─────────────────────────────────────────────
const TOPIC_DEPLOYMENT_CLOUD = {
  id: "deployment-cloud",
  title: "Cloud Deployment",
  courseId: "spring-boot-advanced",
  section: "sba-docker",
  prev: "cicd-basics",
  next: "caching-perf",

  introduction:
    "Deploying a Spring Boot application to the cloud means publishing it to an environment where it is reachable over the internet, auto-restarts on failure, and can scale with demand. " +
    "AWS Elastic Beanstalk is the simplest AWS option: you upload a JAR or a Docker image and Beanstalk manages EC2 instances, load balancers, and health monitoring for you. " +
    "For full control, you can deploy to a raw EC2 instance and manage the process with a systemd service, which ensures the app starts at boot and restarts automatically on crash. " +
    "Both approaches benefit from environment variables for configuration (no secrets baked into the image) and from a health-check endpoint (Spring Actuator's /actuator/health) so the platform knows when the app is ready.",

  realWorldAnalogy: {
    title: "Renting vs. Running Your Own Warehouse",
    body:
      "Elastic Beanstalk is like renting a fully managed warehouse: you drop off your goods (application) and the landlord (AWS) handles the building, electricity, and security guards. " +
      "EC2 with systemd is like leasing an empty building: you have full control but must install the shelving (JRE), hire the guards (firewall rules), and write the procedure manual (systemd unit) yourself. " +
      "Both options let your application receive deliveries (HTTP requests) from the internet, but the managed option trades control for convenience."
  },

  conceptSteps: [
    {
      step: 1,
      title: "AWS Elastic Beanstalk Deployment",
      explanation:
        "The EB CLI (eb) initialises a Beanstalk application, creates an environment backed by EC2 + an Application Load Balancer, and deploys your artefact. " +
        "eb create provisions infrastructure; eb deploy uploads a new version. " +
        "Environment variables (SPRING_DATASOURCE_URL, etc.) are set via eb setenv so they are injected at container startup and never stored in the JAR.",
      code:
`# Install the EB CLI (once)
pip install awsebcli

# Initialise a Beanstalk application in the project root
eb init spring-demo --platform "Docker" --region us-east-1

# Create an environment (provisions EC2, ALB, Auto Scaling group)
eb create spring-demo-prod \\
  --instance-type t3.small \\
  --min-instances 1 \\
  --max-instances 4

# Inject environment variables (no secrets in code)
eb setenv \\
  SPRING_DATASOURCE_URL=jdbc:mysql://rds-host:3306/demodb \\
  SPRING_DATASOURCE_PASSWORD=secret \\
  SPRING_PROFILES_ACTIVE=prod

# Deploy a new version (uploads current directory, triggers rolling update)
eb deploy

# Check environment health
eb health

# SSH into a running instance for debugging
eb ssh`
    },
    {
      step: 2,
      title: "EC2 with systemd Service",
      explanation:
        "For a simple single-instance deployment, copy the JAR to the EC2 host and register it as a systemd service. " +
        "SystemD ensures the process restarts after a crash (Restart=on-failure) and starts at boot (WantedBy=multi-user.target). " +
        "The EnvironmentFile directive points to a protected file containing secret values so they are not visible in the unit file.",
      code:
`# /etc/systemd/system/spring-demo.service
[Unit]
Description=Spring Boot Demo Application
After=network.target

[Service]
User=springapp
WorkingDirectory=/opt/spring-demo
EnvironmentFile=/etc/spring-demo/app.env
ExecStart=/usr/bin/java -XX:+UseContainerSupport -jar /opt/spring-demo/app.jar
SuccessExitStatus=143
Restart=on-failure
RestartSec=10s
StandardOutput=journal
StandardError=journal
SyslogIdentifier=spring-demo

[Install]
WantedBy=multi-user.target

# --- Deploy commands ---
# Copy new JAR to server
scp target/app.jar ec2-user@EC2_HOST:/opt/spring-demo/app.jar

# Reload systemd and restart the service
sudo systemctl daemon-reload
sudo systemctl restart spring-demo
sudo systemctl status  spring-demo

# Follow logs
sudo journalctl -u spring-demo -f`
    },
    {
      step: 3,
      title: "Spring Boot Actuator Health Check",
      explanation:
        "Cloud platforms (Beanstalk, EC2 ALB, Kubernetes) need a reliable health-check URL to determine if the instance should receive traffic. " +
        "Spring Boot Actuator exposes /actuator/health by default. " +
        "Enable liveness and readiness probes for platforms that support them (Kubernetes, Beanstalk enhanced health). " +
        "Restrict sensitive endpoints to internal networks via management.server.port or IP-based security.",
      code:
`# application.properties
management.endpoints.web.exposure.include=health,info,metrics
management.endpoint.health.show-details=when-authorized
management.health.livenessState.enabled=true
management.health.readinessState.enabled=true

# Custom liveness / readiness paths (Spring Boot 2.3+)
# GET /actuator/health/liveness   → 200 UP / 503 DOWN
# GET /actuator/health/readiness  → 200 UP / 503 OUT_OF_SERVICE

# Elastic Beanstalk health-check path (set in .ebextensions or console)
# Health check URL: /actuator/health
# Healthy threshold: 3 consecutive 200 responses
# Unhealthy threshold: 5 consecutive non-200 responses`
    }
  ],

  keyTakeaways: [
    "Elastic Beanstalk abstracts infrastructure management — ideal for teams that want AWS without DevOps overhead.",
    "EC2 + systemd gives full control; the EnvironmentFile directive keeps secrets out of the unit file.",
    "eb setenv and OS environment variables are the right way to supply runtime config; never bake secrets into the JAR.",
    "Spring Boot Actuator's /actuator/health is the standard health-check endpoint for cloud load balancers and orchestrators.",
    "Restart=on-failure in systemd ensures zero-touch recovery from application crashes."
  ],

  practiceQuestions: [
    mcq(
      "deployment-cloud-mcq1",
      "Which systemd directive in a Spring Boot service unit file ensures the application restarts automatically after a crash?",
      [
        "After=network.target",
        "WantedBy=multi-user.target",
        "Restart=on-failure",
        "ExecStartPost=/bin/sleep 5"
      ],
      2,
      "'Restart=on-failure' instructs systemd to restart the process whenever it exits with a non-zero exit code. 'After' controls startup ordering and 'WantedBy' sets the run-level — neither triggers a restart."
    ),
    coding(
      "deployment-cloud-coding1",
      "Write a systemd unit file for a Spring Boot app JAR located at /opt/myapp/app.jar. The service should run as user 'myapp', read env vars from /etc/myapp/app.env, restart on failure, and start at boot.",
      `[Unit]
Description=My Spring Boot App
# TODO

[Service]
# TODO

[Install]
# TODO`,
      `[Unit]
Description=My Spring Boot App
After=network.target

[Service]
User=myapp
WorkingDirectory=/opt/myapp
EnvironmentFile=/etc/myapp/app.env
ExecStart=/usr/bin/java -jar /opt/myapp/app.jar
SuccessExitStatus=143
Restart=on-failure
RestartSec=10s
StandardOutput=journal
StandardError=journal
SyslogIdentifier=myapp

[Install]
WantedBy=multi-user.target`
    )
  ]
};

// ─────────────────────────────────────────────
// SECTION 7 — sba-performance
// ─────────────────────────────────────────────

// 5. Caching and Performance
// ─────────────────────────────────────────────
const TOPIC_CACHING_PERF = {
  id: "caching-perf",
  title: "Caching & Performance",
  courseId: "spring-boot-advanced",
  section: "sba-performance",
  prev: "deployment-cloud",
  next: "async-processing",

  introduction:
    "Caching stores the result of an expensive operation (database query, external API call, complex computation) so subsequent requests for the same data are served from fast in-memory storage instead of re-executing the work. " +
    "Spring Boot's Cache Abstraction (@EnableCaching) decouples business logic from the caching backend: you annotate methods with @Cacheable, @CachePut, or @CacheEvict, and Spring proxies the calls transparently. " +
    "Redis is the most popular distributed cache backend for Spring Boot — it survives application restarts, supports TTL (time-to-live) expiry, and is shared across multiple instances. " +
    "RedisCacheManager lets you configure per-cache TTL values via RedisCacheConfiguration so stale data is automatically evicted.",

  realWorldAnalogy: {
    title: "A Receptionist's Frequently-Asked-Questions Binder",
    body:
      "Every time a visitor asks 'What are your opening hours?' the receptionist could phone the manager and wait for an answer — or check the FAQ binder on the desk. " +
      "@Cacheable is the instruction to check the binder first (cache hit) and only call the manager (database) if the answer isn't there yet. " +
      "@CacheEvict is tearing out the old page when the hours change. " +
      "@CachePut is updating the page after writing new information without disrupting the current lookup. " +
      "Redis is a shared binder visible to every receptionist at every desk (application instance)."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@EnableCaching and @Cacheable",
      explanation:
        "@EnableCaching activates Spring's proxy-based caching infrastructure. " +
        "@Cacheable on a service method checks the named cache for a key matching the method arguments before invoking the method. " +
        "On a cache hit the method body is skipped entirely and the cached value is returned. " +
        "The key is the method parameter by default; use key = '#id' SpEL expressions for composite keys.",
      code:
`@SpringBootApplication
@EnableCaching          // activates the cache proxy
public class Application { public static void main(String[] a) { SpringApplication.run(Application.class, a); } }

// ─── Service ───────────────────────────────────────────────
@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) { this.repo = repo; }

    // Cache the result in "users" cache, keyed by id
    // Method body is only executed on a cache MISS
    @Cacheable(value = "users", key = "#id")
    public User findById(Long id) {
        System.out.println("Loading user " + id + " from database...");
        return repo.findById(id).orElseThrow();
    }

    // Always execute the method AND update the cache (write-through)
    @CachePut(value = "users", key = "#user.id")
    public User save(User user) {
        return repo.save(user);
    }

    // Remove the entry from the cache when the user is deleted
    @CacheEvict(value = "users", key = "#id")
    public void delete(Long id) {
        repo.deleteById(id);
    }

    // Evict ALL entries in the "users" cache
    @CacheEvict(value = "users", allEntries = true)
    public void clearAll() { }
}`
    },
    {
      step: 2,
      title: "Redis CacheManager with TTL",
      explanation:
        "Add spring-boot-starter-data-redis to your pom.xml. " +
        "Define a RedisCacheManager bean with a default TTL and per-cache overrides so stale data is automatically purged. " +
        "RedisCacheConfiguration.defaultCacheConfig() is the baseline; withEntryTtl() sets the expiry. " +
        "Using GenericJackson2JsonRedisSerializer stores values as JSON so they survive application restarts and are readable in Redis CLI.",
      code:
`// pom.xml dependency
// <dependency>
//   <groupId>org.springframework.boot</groupId>
//   <artifactId>spring-boot-starter-data-redis</artifactId>
// </dependency>

@Configuration
public class CacheConfig {

    @Bean
    public RedisCacheManager cacheManager(RedisConnectionFactory factory) {

        // Default config: serialize values as JSON, TTL = 10 minutes
        RedisCacheConfiguration defaults = RedisCacheConfiguration
            .defaultCacheConfig()
            .entryTtl(Duration.ofMinutes(10))
            .disableCachingNullValues()
            .serializeValuesWith(
                RedisSerializationContext.SerializationPair
                    .fromSerializer(new GenericJackson2JsonRedisSerializer())
            );

        // Per-cache TTL overrides
        Map<String, RedisCacheConfiguration> cacheConfigs = new HashMap<>();
        cacheConfigs.put("users",    defaults.entryTtl(Duration.ofMinutes(30)));
        cacheConfigs.put("products", defaults.entryTtl(Duration.ofMinutes(5)));
        cacheConfigs.put("sessions", defaults.entryTtl(Duration.ofHours(1)));

        return RedisCacheManager.builder(factory)
            .cacheDefaults(defaults)
            .withInitialCacheConfigurations(cacheConfigs)
            .build();
    }
}

# application.properties
spring.redis.host=localhost
spring.redis.port=6379`
    },
    {
      step: 3,
      title: "Conditional Caching and Cache Unless",
      explanation:
        "@Cacheable supports condition (evaluated before the method) and unless (evaluated after the method) SpEL expressions. " +
        "Use condition to skip caching for small or anonymous requests. " +
        "Use unless to prevent null results or empty collections from being cached. " +
        "This avoids 'negative caching' (caching 'not found' results) which can mask data availability.",
      code:
`@Service
public class ProductService {

    // Only cache when id > 0 (skip for invalid ids)
    @Cacheable(
        value = "products",
        key = "#id",
        condition = "#id > 0"
    )
    public Product findById(Long id) {
        return repo.findById(id).orElse(null);
    }

    // Cache the result UNLESS it is null
    @Cacheable(
        value = "search-results",
        key = "#query.toLowerCase()",
        unless = "#result == null || #result.isEmpty()"
    )
    public List<Product> search(String query) {
        return repo.findByNameContainingIgnoreCase(query);
    }

    // Evict multiple caches at once
    @Caching(evict = {
        @CacheEvict(value = "products",       key = "#product.id"),
        @CacheEvict(value = "search-results", allEntries = true)
    })
    public Product update(Product product) {
        return repo.save(product);
    }
}`
    }
  ],

  keyTakeaways: [
    "@EnableCaching enables Spring's AOP-based cache proxy; without it, cache annotations are silently ignored.",
    "@Cacheable prevents repeated database calls for the same key; @CachePut keeps the cache in sync on writes; @CacheEvict removes stale entries.",
    "Configure per-cache TTLs in RedisCacheManager to prevent indefinitely stale data.",
    "GenericJackson2JsonRedisSerializer makes cached objects readable in Redis CLI and survives JVM restarts.",
    "Use 'unless' to prevent null/empty results from polluting the cache."
  ],

  practiceQuestions: [
    mcq(
      "caching-perf-mcq1",
      "What is the difference between @Cacheable and @CachePut?",
      [
        "@Cacheable always executes the method; @CachePut checks the cache first",
        "@Cacheable skips the method on a cache hit; @CachePut always executes the method and updates the cache",
        "@Cacheable stores results in Redis; @CachePut stores them in an in-memory map",
        "@Cacheable and @CachePut are interchangeable"
      ],
      1,
      "@Cacheable is read-through: if the cache contains the key the method is not called. @CachePut is write-through: the method always executes and its return value always updates the cache — useful for save/update operations."
    ),
    coding(
      "caching-perf-coding1",
      "Write a Spring service method 'getProductById(Long id)' annotated with @Cacheable that caches in a cache named 'products', keyed by 'id', and does NOT cache the result if the returned product is null.",
      `@Service
public class ProductService {

    private final ProductRepository repo;

    public ProductService(ProductRepository repo) { this.repo = repo; }

    // TODO: annotate with @Cacheable — cache name: products, key: #id, skip caching if result is null
    public Product getProductById(Long id) {
        return repo.findById(id).orElse(null);
    }
}`,
      `@Service
public class ProductService {

    private final ProductRepository repo;

    public ProductService(ProductRepository repo) { this.repo = repo; }

    @Cacheable(value = "products", key = "#id", unless = "#result == null")
    public Product getProductById(Long id) {
        return repo.findById(id).orElse(null);
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 6. Async Processing
// ─────────────────────────────────────────────
const TOPIC_ASYNC_PROCESSING = {
  id: "async-processing",
  title: "Async Processing",
  courseId: "spring-boot-advanced",
  section: "sba-performance",
  prev: "caching-perf",
  next: "scheduling",

  introduction:
    "Asynchronous processing allows a Spring Boot application to offload long-running tasks (email sending, PDF generation, external API calls) to a background thread pool, freeing the HTTP request thread to return a response immediately. " +
    "@EnableAsync activates Spring's async proxy infrastructure. " +
    "@Async on a service method causes it to execute on a dedicated thread from a ThreadPoolTaskExecutor rather than on the caller's thread. " +
    "The method can return void (fire-and-forget) or CompletableFuture<T> (non-blocking result with callback support). " +
    "Proper exception handling requires an AsyncUncaughtExceptionHandler because exceptions in void @Async methods do not propagate to the caller.",

  realWorldAnalogy: {
    title: "A Restaurant with Separate Waiter and Kitchen Threads",
    body:
      "In a synchronous restaurant the waiter would stand at the grill and watch your steak cook — blocking all other customers. " +
      "@Async is the ticket system: the waiter takes your order (starts the @Async method), hands the ticket to the kitchen (thread pool), and immediately goes back to seat the next customer. " +
      "CompletableFuture is the buzzer the waiter gives you — when it goes off (future completes) you go pick up your food. " +
      "AsyncUncaughtExceptionHandler is the kitchen supervisor who handles emergencies (exceptions) without the customer ever knowing."
  },

  conceptSteps: [
    {
      step: 1,
      title: "@EnableAsync and ThreadPoolTaskExecutor",
      explanation:
        "@EnableAsync on a @Configuration class activates Spring's async proxy. " +
        "Define a ThreadPoolTaskExecutor bean named 'taskExecutor' to control the thread pool used by @Async methods. " +
        "corePoolSize is the number of always-alive threads; maxPoolSize is the upper limit under load; queueCapacity is how many tasks can wait before rejection. " +
        "threadNamePrefix helps identify async threads in logs and stack traces.",
      code:
`@Configuration
@EnableAsync
public class AsyncConfig implements AsyncConfigurer {

    @Bean(name = "taskExecutor")
    public ThreadPoolTaskExecutor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);          // threads always alive
        executor.setMaxPoolSize(20);          // max under high load
        executor.setQueueCapacity(100);       // tasks queued before rejection
        executor.setThreadNamePrefix("async-");
        executor.setRejectedExecutionHandler(
            new ThreadPoolExecutor.CallerRunsPolicy()  // caller runs if full
        );
        executor.initialize();
        return executor;
    }

    // Handle exceptions from void @Async methods
    @Override
    public AsyncUncaughtExceptionHandler getAsyncUncaughtExceptionHandler() {
        return new SimpleAsyncUncaughtExceptionHandler();
    }
}`
    },
    {
      step: 2,
      title: "@Async Methods Returning CompletableFuture",
      explanation:
        "Annotate a service method with @Async(\"taskExecutor\") to run it on the named executor. " +
        "Returning CompletableFuture.completedFuture(result) wraps the result so callers can chain .thenApply(), .thenCombine(), or join() for parallel fan-out patterns. " +
        "Note: @Async only works when the method is called through a Spring proxy — calling an @Async method from within the same class bypasses the proxy and runs synchronously.",
      code:
`@Service
public class NotificationService {

    private final EmailClient emailClient;
    private final SmsClient    smsClient;

    public NotificationService(EmailClient e, SmsClient s) {
        this.emailClient = e; this.smsClient = s;
    }

    // Fire-and-forget — void return, exception handled by AsyncUncaughtExceptionHandler
    @Async("taskExecutor")
    public void sendWelcomeEmail(String to) {
        emailClient.send(to, "Welcome!", "Thanks for signing up.");
    }

    // Returns a future so the caller can await or combine results
    @Async("taskExecutor")
    public CompletableFuture<String> sendSms(String phone, String message) {
        String result = smsClient.send(phone, message);
        return CompletableFuture.completedFuture(result);
    }
}

// ─── Caller (Controller or another Service) ────────────────
@RestController
@RequestMapping("/users")
public class UserController {

    private final NotificationService notif;

    @PostMapping
    public ResponseEntity<User> register(@RequestBody UserRequest req) {
        User user = userService.create(req);

        // Non-blocking — HTTP response returned before email is sent
        notif.sendWelcomeEmail(user.getEmail());

        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }

    @GetMapping("/{id}/notify")
    public ResponseEntity<Map<String, String>> notify(@PathVariable Long id)
        throws ExecutionException, InterruptedException {

        User user = userService.findById(id);

        // Fan-out: send email and SMS in parallel
        CompletableFuture<String> emailFuture = notif.sendEmail(user.getEmail());
        CompletableFuture<String> smsFuture   = notif.sendSms(user.getPhone(), "Hi!");

        // Wait for both
        CompletableFuture.allOf(emailFuture, smsFuture).join();

        return ResponseEntity.ok(Map.of(
            "email", emailFuture.get(),
            "sms",   smsFuture.get()
        ));
    }
}`
    },
    {
      step: 3,
      title: "Custom AsyncUncaughtExceptionHandler",
      explanation:
        "Exceptions thrown inside void @Async methods are silently swallowed unless you register an AsyncUncaughtExceptionHandler. " +
        "Implement the interface and log or alert in handleUncaughtException. " +
        "For CompletableFuture-returning methods, exceptions are captured in the future — use .exceptionally() or .handle() on the caller side.",
      code:
`// Custom handler — logs and sends to an alerting system
@Component
public class AppAsyncExceptionHandler implements AsyncUncaughtExceptionHandler {

    private static final Logger log =
        LoggerFactory.getLogger(AppAsyncExceptionHandler.class);

    @Override
    public void handleUncaughtException(
            Throwable ex, Method method, Object... params) {

        log.error("Async exception in method '{}' with params {}: {}",
            method.getName(), Arrays.toString(params), ex.getMessage(), ex);
        // optionally: alertService.sendAlert(...)
    }
}

// Register in AsyncConfig
@Configuration
@EnableAsync
public class AsyncConfig implements AsyncConfigurer {

    @Autowired
    private AppAsyncExceptionHandler asyncExceptionHandler;

    @Override
    public AsyncUncaughtExceptionHandler getAsyncUncaughtExceptionHandler() {
        return asyncExceptionHandler;
    }
}`
    }
  ],

  keyTakeaways: [
    "@EnableAsync activates async processing; without it @Async annotations are ignored.",
    "Define a named ThreadPoolTaskExecutor to control concurrency — never use the default SimpleAsyncTaskExecutor in production (it creates a new thread per task).",
    "@Async only works through Spring proxies — calling an @Async method from the same class is a common bug.",
    "CompletableFuture return type enables fan-out patterns where multiple async tasks run in parallel and results are combined.",
    "Register an AsyncUncaughtExceptionHandler to capture exceptions from void @Async methods, which otherwise disappear silently."
  ],

  practiceQuestions: [
    mcq(
      "async-processing-mcq1",
      "Why does calling an @Async method from within the same class not execute asynchronously?",
      [
        "Because @Async only works on public methods",
        "Because Spring's AOP proxy is bypassed — the call goes directly to the target object, not through the proxy",
        "Because the ThreadPoolTaskExecutor is not initialized yet",
        "Because void methods cannot be proxied"
      ],
      1,
      "Spring implements @Async via AOP proxying. When a method is called from outside the class, the call passes through the proxy which intercepts it and submits it to the thread pool. Internal 'this' calls bypass the proxy, so @Async has no effect."
    ),
    coding(
      "async-processing-coding1",
      "Write an AsyncConfig class that enables async, defines a ThreadPoolTaskExecutor bean named 'taskExecutor' with corePoolSize=4, maxPoolSize=10, queueCapacity=50, threadNamePrefix='worker-', and registers a SimpleAsyncUncaughtExceptionHandler.",
      `@Configuration
public class AsyncConfig implements AsyncConfigurer {
    // TODO: @EnableAsync, define taskExecutor bean, register exception handler
}`,
      `@Configuration
@EnableAsync
public class AsyncConfig implements AsyncConfigurer {

    @Bean(name = "taskExecutor")
    public ThreadPoolTaskExecutor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(4);
        executor.setMaxPoolSize(10);
        executor.setQueueCapacity(50);
        executor.setThreadNamePrefix("worker-");
        executor.initialize();
        return executor;
    }

    @Override
    public AsyncUncaughtExceptionHandler getAsyncUncaughtExceptionHandler() {
        return new SimpleAsyncUncaughtExceptionHandler();
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 7. Scheduling
// ─────────────────────────────────────────────
const TOPIC_SCHEDULING = {
  id: "scheduling",
  title: "Scheduling",
  courseId: "spring-boot-advanced",
  section: "sba-performance",
  prev: "async-processing",
  next: "thread-pooling",

  introduction:
    "Spring's @Scheduled annotation provides declarative task scheduling without an external scheduler. " +
    "@EnableScheduling activates the scheduling infrastructure and a single-threaded default executor runs all scheduled tasks sequentially. " +
    "Three timing modes are available: fixedRate runs the method at a constant interval regardless of execution time, fixedDelay waits a set period after the previous execution completes, and cron accepts standard cron expressions (six fields including seconds) for calendar-based schedules. " +
    "initialDelay postpones the first execution after application startup. " +
    "For production use with multiple tasks, always configure a custom ThreadPoolTaskScheduler to prevent one slow task from blocking others.",

  realWorldAnalogy: {
    title: "A Building's Automated Maintenance Schedule",
    body:
      "fixedRate is the smoke-alarm test that runs every Monday at 9 AM regardless of how long the test takes. " +
      "fixedDelay is the cleaning crew that starts the next room only after finishing the current one, then waits 30 minutes before starting again. " +
      "cron is the HVAC system timer — programmed with a specific calendar rule like '09:00 on weekdays'. " +
      "@EnableScheduling is the building management system that activates all these timers when the building opens. " +
      "Without a custom thread pool, all maintenance crews share one elevator — one slow job blocks everyone else."
  },

  conceptSteps: [
    {
      step: 1,
      title: "fixedRate, fixedDelay, and initialDelay",
      explanation:
        "fixedRate = 5000 fires every 5 000 ms from the start of the previous execution. " +
        "If the task takes 7 s, the next execution starts immediately after the previous ends (no overlap by default in a single-thread scheduler). " +
        "fixedDelay = 5000 waits 5 000 ms after the previous execution COMPLETES before starting the next, giving breathing room. " +
        "initialDelay defers the first run so the application has time to finish startup before background tasks start.",
      code:
`@Configuration
@EnableScheduling
public class SchedulingConfig { }   // activates scheduling

@Component
public class ReportJobs {

    private static final Logger log = LoggerFactory.getLogger(ReportJobs.class);

    // Runs every 5 seconds from the START of the previous run
    @Scheduled(fixedRate = 5_000)
    public void heartbeat() {
        log.info("Heartbeat at {}", LocalTime.now());
    }

    // Waits 10 seconds after the previous run FINISHES before running again
    @Scheduled(fixedDelay = 10_000)
    public void syncCache() {
        log.info("Syncing cache...");
        // potentially long-running
    }

    // Delay the first execution by 30 seconds after application startup
    @Scheduled(fixedRate = 60_000, initialDelay = 30_000)
    public void warmUp() {
        log.info("Running warm-up task");
    }
}`
    },
    {
      step: 2,
      title: "Cron Expressions",
      explanation:
        "Spring's cron format has SIX fields: second minute hour day-of-month month day-of-week. " +
        "Common patterns: '0 0 * * * *' = top of every hour; '0 0 9 * * MON-FRI' = 09:00 on weekdays; '0 */15 * * * *' = every 15 minutes. " +
        "The Spring-specific @Scheduled cron also accepts 'zone' to specify a time zone so the schedule follows wall-clock time even during DST transitions.",
      code:
`@Component
public class ScheduledTasks {

    // Every hour on the hour: second=0 minute=0 hour=* ...
    @Scheduled(cron = "0 0 * * * *")
    public void hourlyReport() { /* generate hourly stats */ }

    // Every weekday at 09:00 in the London time zone
    @Scheduled(cron = "0 0 9 * * MON-FRI", zone = "Europe/London")
    public void morningBriefing() { /* send daily digest email */ }

    // Every 15 minutes
    @Scheduled(cron = "0 */15 * * * *")
    public void pollExternalApi() { /* check for new events */ }

    // First day of every month at midnight
    @Scheduled(cron = "0 0 0 1 * *")
    public void monthlyBilling() { /* generate invoices */ }

    // Every Sunday at 02:00 for maintenance window
    @Scheduled(cron = "0 0 2 * * SUN")
    public void databaseMaintenance() { /* vacuum, reindex */ }
}`
    },
    {
      step: 3,
      title: "Custom ThreadPoolTaskScheduler",
      explanation:
        "By default, Spring uses a single-thread executor for all @Scheduled tasks. " +
        "If one task blocks, all others queue behind it. " +
        "Define a ThreadPoolTaskScheduler bean to give the scheduler its own pool. " +
        "setPoolSize controls the number of concurrent scheduled tasks. " +
        "setErrorHandler prevents one failing task from silently stopping the scheduler.",
      code:
`@Configuration
@EnableScheduling
public class SchedulerConfig {

    @Bean
    public ThreadPoolTaskScheduler taskScheduler() {
        ThreadPoolTaskScheduler scheduler = new ThreadPoolTaskScheduler();
        scheduler.setPoolSize(5);                           // up to 5 concurrent scheduled tasks
        scheduler.setThreadNamePrefix("scheduled-");
        scheduler.setAwaitTerminationSeconds(30);           // graceful shutdown timeout
        scheduler.setWaitForTasksToCompleteOnShutdown(true);
        scheduler.setErrorHandler(t ->
            LoggerFactory.getLogger(SchedulerConfig.class)
                .error("Scheduled task failed: {}", t.getMessage(), t)
        );
        return scheduler;
    }
}`
    }
  ],

  keyTakeaways: [
    "@EnableScheduling is required to activate the scheduling infrastructure — without it @Scheduled annotations are ignored.",
    "fixedRate maintains a constant execution frequency; fixedDelay is safer when tasks have variable duration.",
    "Spring cron expressions have SIX fields (includes seconds); standard Unix cron has five.",
    "Use 'zone' in @Scheduled cron to follow local wall-clock time and handle DST transitions correctly.",
    "Always configure a custom ThreadPoolTaskScheduler in production to prevent one slow task from starving others."
  ],

  practiceQuestions: [
    mcq(
      "scheduling-mcq1",
      "What is the difference between fixedRate and fixedDelay in @Scheduled?",
      [
        "fixedRate is in milliseconds; fixedDelay is in seconds",
        "fixedRate fires at a constant interval from the START of each execution; fixedDelay waits from the END of each execution",
        "fixedRate supports cron expressions; fixedDelay does not",
        "fixedDelay fires at a constant interval from the START; fixedRate waits from the END"
      ],
      1,
      "fixedRate measures the gap between the start of consecutive executions. fixedDelay measures the gap between the end of one execution and the start of the next. If a task takes longer than fixedRate, executions can pile up (bounded by pool size)."
    ),
    coding(
      "scheduling-coding1",
      "Write a @Component class with two scheduled methods: one using cron to run every weekday at 08:00 (London time zone), and one using fixedDelay of 30 seconds with an initialDelay of 60 seconds.",
      `@Component
public class MyScheduler {
    // TODO: cron job at 08:00 weekdays London time
    // TODO: fixedDelay=30s, initialDelay=60s
}`,
      `@Component
public class MyScheduler {

    private static final Logger log = LoggerFactory.getLogger(MyScheduler.class);

    @Scheduled(cron = "0 0 8 * * MON-FRI", zone = "Europe/London")
    public void morningReport() {
        log.info("Running morning report at {}", LocalTime.now());
    }

    @Scheduled(fixedDelay = 30_000, initialDelay = 60_000)
    public void periodicSync() {
        log.info("Periodic sync at {}", LocalTime.now());
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// 8. Thread Pooling
// ─────────────────────────────────────────────
const TOPIC_THREAD_POOLING = {
  id: "thread-pooling",
  title: "Thread Pooling",
  courseId: "spring-boot-advanced",
  section: "sba-performance",
  prev: "scheduling",
  next: "actuator",

  introduction:
    "A thread pool maintains a set of pre-created worker threads that execute submitted tasks, avoiding the overhead of creating and destroying threads for every request. " +
    "Spring's ThreadPoolTaskExecutor wraps Java's ThreadPoolExecutor with a bean-friendly API. " +
    "Key parameters are corePoolSize (threads always alive), maxPoolSize (upper ceiling under load), queueCapacity (task buffer), and threadNamePrefix (log readability). " +
    "When the queue is full and the pool is at maxPoolSize, a RejectedExecutionHandler decides what happens: CallerRunsPolicy slows the caller instead of losing tasks; AbortPolicy throws an exception; DiscardPolicy silently drops tasks. " +
    "Proper thread-pool sizing prevents resource exhaustion while maximising throughput.",

  realWorldAnalogy: {
    title: "A Customer-Service Call Centre",
    body:
      "corePoolSize is the number of agents always on shift — even during quiet periods they are available. " +
      "maxPoolSize is the total number of desks that can be staffed when the phone lines are busy. " +
      "queueCapacity is the on-hold queue: callers wait here when all agents are busy before new desks open. " +
      "CallerRunsPolicy is the manager jumping on a call when the queue overflows instead of losing the customer. " +
      "threadNamePrefix is the name badge agents wear — 'support-agent-3' — so supervisors (log analysis tools) know exactly who handled each call."
  },

  conceptSteps: [
    {
      step: 1,
      title: "Configuring ThreadPoolTaskExecutor",
      explanation:
        "corePoolSize threads are created eagerly (or on first use, depending on prestartAllCoreThreads). " +
        "When all core threads are busy, new tasks go to the queue. " +
        "Only when the queue is full are additional threads (up to maxPoolSize) created. " +
        "This counter-intuitive order (queue before extra threads) is standard JDK ThreadPoolExecutor behaviour. " +
        "setKeepAliveSeconds controls how long idle threads above corePoolSize survive before being terminated.",
      code:
`@Configuration
public class ThreadPoolConfig {

    @Bean(name = "generalExecutor")
    public ThreadPoolTaskExecutor generalExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();

        // Always-alive threads
        executor.setCorePoolSize(10);

        // Maximum threads under peak load
        executor.setMaxPoolSize(50);

        // Task queue — sits between core and max thread creation
        executor.setQueueCapacity(200);

        // Log-friendly thread names: "general-1", "general-2", ...
        executor.setThreadNamePrefix("general-");

        // Idle extra-threads (> core) live for 60 s before termination
        executor.setKeepAliveSeconds(60);

        // Graceful shutdown: wait up to 30 s for running tasks
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(30);

        // Rejection policy: caller thread runs the task (back-pressure)
        executor.setRejectedExecutionHandler(
            new ThreadPoolExecutor.CallerRunsPolicy()
        );

        executor.initialize();
        return executor;
    }
}`
    },
    {
      step: 2,
      title: "Rejection Policies Compared",
      explanation:
        "Java provides four built-in rejection policies. " +
        "CallerRunsPolicy is safest for web applications: the submitting thread executes the task, slowing the producer naturally (back-pressure). " +
        "AbortPolicy throws RejectedExecutionException — callers must handle it. " +
        "DiscardPolicy silently drops the task — only appropriate when task loss is acceptable. " +
        "DiscardOldestPolicy removes the oldest queued task to make room — risky if older tasks are more important.",
      code:
`// CallerRunsPolicy — recommended for Spring MVC/WebFlux services
executor.setRejectedExecutionHandler(
    new ThreadPoolExecutor.CallerRunsPolicy()
);

// AbortPolicy — throw exception so the caller can retry or return 503
executor.setRejectedExecutionHandler(
    new ThreadPoolExecutor.AbortPolicy()
);

// Custom policy — log and optionally retry
executor.setRejectedExecutionHandler((task, pool) -> {
    log.warn("Task {} rejected from pool {}", task, pool);
    if (!pool.isShutdown()) {
        try {
            // Block until space is available (provides back-pressure)
            pool.getQueue().put(task);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
});`
    },
    {
      step: 3,
      title: "Monitoring and Tuning the Thread Pool",
      explanation:
        "Expose thread-pool metrics via Spring Boot Actuator and Micrometer so you can observe active threads, queue size, and completed task count in real time. " +
        "Register the executor as a Micrometer ExecutorService metric with a name so dashboards can graph saturation and throughput. " +
        "Tuning rule of thumb: for CPU-bound tasks set pool size ≈ number of CPU cores; for I/O-bound tasks (DB, HTTP) set it 2–10× the core count.",
      code:
`@Configuration
public class ThreadPoolConfig {

    @Bean(name = "ioExecutor")
    public ThreadPoolTaskExecutor ioExecutor(MeterRegistry registry) {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(20);
        executor.setMaxPoolSize(100);
        executor.setQueueCapacity(500);
        executor.setThreadNamePrefix("io-");
        executor.setRejectedExecutionHandler(
            new ThreadPoolExecutor.CallerRunsPolicy()
        );
        executor.initialize();

        // Register Micrometer metrics: active threads, queue size, completed tasks
        ExecutorServiceMetrics.monitor(
            registry,
            executor.getThreadPoolExecutor(),
            "io.executor",
            Tags.of("type", "io-bound")
        );

        return executor;
    }
}

// Access metrics programmatically (e.g., in a health indicator)
@Component
public class ExecutorHealthIndicator extends AbstractHealthIndicator {

    @Autowired
    @Qualifier("ioExecutor")
    private ThreadPoolTaskExecutor executor;

    @Override
    protected void doHealthCheck(Health.Builder builder) {
        ThreadPoolExecutor pool = executor.getThreadPoolExecutor();
        int queueSize = pool.getQueue().size();
        builder.withDetail("activeThreads",   pool.getActiveCount())
               .withDetail("queueSize",       queueSize)
               .withDetail("completedTasks",  pool.getCompletedTaskCount());
        if (queueSize > 400) {
            builder.down().withDetail("reason", "Queue near capacity");
        } else {
            builder.up();
        }
    }
}`
    }
  ],

  keyTakeaways: [
    "Thread pool sizing is critical: too small causes queuing delays; too large wastes memory and causes context-switch overhead.",
    "Task queue fills before extra threads (above corePoolSize) are created — this is standard JDK ThreadPoolExecutor behaviour.",
    "CallerRunsPolicy provides natural back-pressure and is the safest rejection policy for web applications.",
    "setWaitForTasksToCompleteOnShutdown(true) ensures in-flight tasks complete before the application context closes.",
    "Register thread pool metrics with Micrometer to observe saturation and tune pool parameters with real traffic data."
  ],

  practiceQuestions: [
    mcq(
      "thread-pooling-mcq1",
      "In a ThreadPoolTaskExecutor with corePoolSize=5, maxPoolSize=20, and queueCapacity=100, when does Spring create thread number 6?",
      [
        "When the 6th task is submitted",
        "When all 5 core threads are busy AND the queue has 100 tasks waiting",
        "When 2 core threads are busy",
        "Thread 6 is created immediately at startup"
      ],
      1,
      "ThreadPoolExecutor creates threads beyond corePoolSize only after the work queue is full. With queueCapacity=100, the 6th thread is created only when all 5 core threads are busy and all 100 queue slots are occupied."
    ),
    coding(
      "thread-pooling-coding1",
      "Define a ThreadPoolTaskExecutor Spring bean named 'reportExecutor' with: corePoolSize=5, maxPoolSize=15, queueCapacity=50, threadNamePrefix='report-', graceful shutdown waiting 20 seconds, and CallerRunsPolicy for rejected tasks.",
      `@Configuration
public class ReportExecutorConfig {
    @Bean(name = "reportExecutor")
    public ThreadPoolTaskExecutor reportExecutor() {
        // TODO
    }
}`,
      `@Configuration
public class ReportExecutorConfig {

    @Bean(name = "reportExecutor")
    public ThreadPoolTaskExecutor reportExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);
        executor.setMaxPoolSize(15);
        executor.setQueueCapacity(50);
        executor.setThreadNamePrefix("report-");
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(20);
        executor.setRejectedExecutionHandler(
            new ThreadPoolExecutor.CallerRunsPolicy()
        );
        executor.initialize();
        return executor;
    }
}`
    )
  ]
};

// ─────────────────────────────────────────────
// Export
// ─────────────────────────────────────────────
export const SB_ADV_PART2B = {
  "spring-boot-advanced::sba-docker::dockerizing-spring-boot": TOPIC_DOCKERIZING_SB,
  "spring-boot-advanced::sba-docker::docker-compose": TOPIC_DOCKER_COMPOSE,
  "spring-boot-advanced::sba-docker::cicd-basics": TOPIC_CICD_BASICS,
  "spring-boot-advanced::sba-docker::deployment-cloud": TOPIC_DEPLOYMENT_CLOUD,
  "spring-boot-advanced::sba-performance::caching-perf": TOPIC_CACHING_PERF,
  "spring-boot-advanced::sba-performance::async-processing": TOPIC_ASYNC_PROCESSING,
  "spring-boot-advanced::sba-performance::scheduling": TOPIC_SCHEDULING,
  "spring-boot-advanced::sba-performance::thread-pooling": TOPIC_THREAD_POOLING,
};
