function mcq(id, question, options, answerIndex, explanation) {
  return { type: "mcq", id, question, options, answerIndex, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

const introKubernetes = {
  id: "intro-kubernetes",
  title: "Introduction to Kubernetes",
  courseId: "kubernetes",
  section: "basics",
  prev: null,
  next: "container-fundamentals",
  introduction:
    "Kubernetes (K8s) is an open-source container orchestration platform originally developed by Google and now maintained by the CNCF. It automates the deployment, scaling, and management of containerized applications across clusters of machines. Understanding why Kubernetes exists requires first appreciating the problems of running containers at scale in production.",
  realWorldAnalogy: {
    title: "The Shipping Port",
    body:
      "Think of Kubernetes as the control system of a massive shipping port. Individual containers (Docker containers) are like shipping containers — standardized boxes that hold cargo (your application). The port authority (Kubernetes) decides which dock (node) each container goes to, automatically reroutes containers if a dock breaks down, scales up the number of cranes (replicas) when traffic spikes, and ensures the right number of containers are always loaded and ready. Without this coordination system, hundreds of ships and thousands of containers would be chaos.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "What Is Kubernetes and Why It Exists",
      explanation:
        "Before containers, applications ran on dedicated servers or VMs. This was wasteful and slow to scale. Docker solved packaging, but running hundreds of containers manually across dozens of machines — handling failures, scaling, networking — became unmanageable. Kubernetes solves exactly this: it is an orchestrator that treats your entire cluster as a single deployment target.",
      code: `# Without Kubernetes (manual container management pain points):
# - SSH into server-1, run: docker run -d myapp:v2
# - SSH into server-2, run: docker run -d myapp:v2
# - server-3 crashes -> manually restart containers
# - Traffic spike -> manually spin up 10 more containers
# - Rolling update -> coordinate across all servers manually

# With Kubernetes (declarative, automated):
kubectl apply -f deployment.yaml   # Describe desired state
# K8s handles: scheduling, self-healing, scaling, rolling updates`,
    },
    {
      step: 2,
      title: "Containers vs Virtual Machines",
      explanation:
        "Virtual Machines virtualize hardware — each VM runs a full OS kernel, consuming gigabytes of RAM and taking minutes to boot. Containers virtualize the OS — they share the host kernel, start in milliseconds, and consume megabytes. Kubernetes orchestrates containers (not VMs) because containers' lightweight nature enables the density and speed K8s needs to manage thousands of workloads efficiently.",
      code: `# VM overhead (conceptual):
# [ App A ] [ App B ] [ App C ]
# [ Guest OS ] [ Guest OS ] [ Guest OS ]   <- each ~1-2 GB RAM, ~1 min boot
# [        Hypervisor (VMware/KVM)        ]
# [              Host OS                  ]
# [              Hardware                 ]

# Container efficiency (conceptual):
# [ App A ] [ App B ] [ App C ]
# [ Libs  ] [ Libs  ] [ Libs  ]            <- each ~50-200 MB, ~0.5s start
# [         Container Runtime (Docker)    ]
# [              Host OS Kernel           ]
# [              Hardware                 ]`,
    },
    {
      step: 3,
      title: "Monolithic vs Microservices Architecture",
      explanation:
        "A monolithic app bundles all features (auth, payments, catalog, notifications) into one deployable unit. One bug in the payments module can take down the entire app. Microservices split each feature into an independent service that can be deployed, scaled, and updated on its own. Kubernetes excels at managing microservices — it gives each service its own pods, handles inter-service networking, and scales each independently based on load.",
      code: `# Monolith deployment — one big unit:
# kubectl apply -f monolith-deployment.yaml   (all or nothing)

# Microservices on Kubernetes — each service independent:
kubectl apply -f auth-service/deployment.yaml
kubectl apply -f payments-service/deployment.yaml
kubectl apply -f catalog-service/deployment.yaml
kubectl apply -f notifications-service/deployment.yaml

# Scale only the catalog service during a sale event:
kubectl scale deployment catalog-service --replicas=20
# Auth and payments stay at their current replica counts`,
    },
    {
      step: 4,
      title: "Kubernetes Architecture Overview",
      explanation:
        "A Kubernetes cluster has two main roles: the Control Plane (master) and Worker Nodes. The control plane makes global decisions — where to schedule pods, how to respond to failures. Worker nodes are the machines that actually run your containerized workloads. You interact with the cluster through kubectl, which talks to the API Server on the control plane.",
      code: `# High-level K8s cluster topology:
#
#   [ kubectl / Dashboard / CI-CD ]
#            |
#   +---------+------------------+
#   |      CONTROL PLANE         |
#   |  API Server  |  Scheduler  |
#   |  Controller  |    etcd     |
#   +---------+------------------+
#            |
#   +---------+------------------+
#   |      WORKER NODE(s)        |
#   |  Kubelet | Kube-Proxy      |
#   |  [ Pod ]  [ Pod ]  [ Pod ] |
#   +----------------------------+

# Check cluster info:
kubectl cluster-info
kubectl get nodes`,
    },
    {
      step: 5,
      title: "Core Kubernetes Objects at a Glance",
      explanation:
        "Kubernetes manages workloads through a hierarchy of objects. A Pod is the smallest deployable unit (one or more containers). A ReplicaSet ensures N copies of a pod are always running. A Deployment manages ReplicaSets for rolling updates and rollbacks. A Service provides stable networking to reach pods. A Namespace provides logical isolation within a cluster.",
      code: `# The object hierarchy in practice:
#
#  Deployment
#    └── ReplicaSet (current)
#          ├── Pod 1  [ container: myapp:v2 ]
#          ├── Pod 2  [ container: myapp:v2 ]
#          └── Pod 3  [ container: myapp:v2 ]
#
#  Service ──> selects Pods by label ──> load balances traffic

# List the main object types:
kubectl api-resources --namespaced=true | head -20`,
    },
  ],
  keyTakeaways: [
    "Kubernetes automates container scheduling, self-healing, scaling, and rolling updates across a cluster.",
    "Containers share the host OS kernel and are far lighter than VMs — K8s is designed around this efficiency.",
    "Microservices architectures benefit most from Kubernetes because each service can be scaled and updated independently.",
    "The Control Plane (API Server, Scheduler, Controller Manager, etcd) manages cluster state; Worker Nodes run pods.",
    "You interact with K8s declaratively: describe desired state in YAML, and K8s continuously reconciles actual state to match it.",
    "Core objects to learn first: Pod, ReplicaSet, Deployment, Service, Namespace — everything else builds on these.",
  ],
  practiceQuestions: [
    mcq(
      "ik-1",
      "What problem does Kubernetes primarily solve?",
      [
        "Packaging applications into container images",
        "Orchestrating and managing containers at scale across multiple machines",
        "Providing a virtual machine hypervisor",
        "Replacing the Docker container runtime",
      ],
      1,
      "Kubernetes is a container orchestrator. Docker (or another runtime) handles packaging and running individual containers. K8s handles running, scheduling, scaling, and healing many containers across many machines."
    ),
    mcq(
      "ik-2",
      "Which of the following is a key advantage of containers over virtual machines?",
      [
        "Containers run a full separate OS kernel per instance",
        "Containers take longer to start but use less disk",
        "Containers share the host OS kernel, making them lightweight and fast to start",
        "Containers cannot be run on the same host as VMs",
      ],
      2,
      "Containers virtualize at the OS level and share the host kernel. This means millisecond startup times and megabytes of overhead versus minutes and gigabytes for VMs."
    ),
    mcq(
      "ik-3",
      "In Kubernetes, what is the 'desired state' model?",
      [
        "You SSH into each node and manually start containers",
        "You describe what you want (e.g., 3 replicas of myapp) and K8s continuously works to match that",
        "Kubernetes polls a central database every minute for new instructions",
        "You must restart the cluster every time you make a change",
      ],
      1,
      "Kubernetes uses a declarative reconciliation loop: you declare desired state (in YAML), controllers watch actual state, and reconcile differences continuously."
    ),
    mcq(
      "ik-4",
      "Which Kubernetes component is the single source of truth for cluster state?",
      [
        "kubelet",
        "kube-proxy",
        "etcd",
        "CoreDNS",
      ],
      2,
      "etcd is the distributed key-value store that holds all cluster state. Every object (pods, deployments, services, configs) is persisted in etcd. If etcd is lost without a backup, the cluster's state is lost."
    ),
    coding(
      "ik-c1",
      "Write a shell snippet that: (1) checks the Kubernetes cluster info, (2) lists all nodes with their status and roles, and (3) lists all namespaces. Add a comment above each command explaining what it does.",
      `# 1. Check cluster info
___

# 2. List all nodes with status and roles
___

# 3. List all namespaces
___`,
      `# 1. Check cluster info — shows control plane and CoreDNS endpoints
kubectl cluster-info

# 2. List all nodes with status and roles
kubectl get nodes -o wide

# 3. List all namespaces
kubectl get namespaces`
    ),
  ],
};

const containerFundamentals = {
  id: "container-fundamentals",
  title: "Container Fundamentals",
  courseId: "kubernetes",
  section: "basics",
  prev: "intro-kubernetes",
  next: "k8s-architecture",
  introduction:
    "Containers are the building blocks that Kubernetes orchestrates. A container bundles an application together with all its dependencies — libraries, config files, runtime — into a single portable unit that runs identically on any machine with a container runtime. Docker is the most widely used tool for building and running containers, and understanding Dockerfiles and the container lifecycle is essential before working with Kubernetes.",
  realWorldAnalogy: {
    title: "The Lunchbox",
    body:
      "A container image is like a sealed lunchbox recipe card: it specifies exactly what ingredients (dependencies) to pack and how to arrange them. When you 'run' the container, you produce an actual lunchbox (running container) from that recipe. Every lunchbox made from the same recipe card is identical — it doesn't matter whether you make it at home, at the office, or in a factory. This is why 'it works on my machine' stops being an excuse: if it runs in your container locally, it runs exactly the same in production.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Images vs Containers",
      explanation:
        "A container image is an immutable, layered snapshot of a filesystem — think of it as a class definition or a template. A container is a running instance of that image — a process with its own isolated filesystem, network, and process space. You can run many containers from the same image, just as you can create many objects from one class. Images are stored in registries (Docker Hub, Amazon ECR, Google GCR).",
      code: `# Pull an image from Docker Hub (the registry):
docker pull nginx:1.25

# List local images:
docker images

# Run a container FROM the image (creates a live instance):
docker run -d --name my-nginx -p 8080:80 nginx:1.25

# List running containers:
docker ps

# The image (nginx:1.25) is unchanged — you can run 10 more containers from it:
docker run -d --name my-nginx-2 -p 8081:80 nginx:1.25`,
    },
    {
      step: 2,
      title: "Writing a Dockerfile",
      explanation:
        "A Dockerfile is a script of instructions that tells Docker how to build a custom image. It starts with a base image (FROM), copies your application code (COPY), installs dependencies (RUN), declares the port to expose (EXPOSE), and defines the command to start the app (CMD or ENTRYPOINT). Each instruction creates a new read-only layer, which Docker caches — so unchanged layers are reused on rebuilds, making builds fast.",
      code: `# Dockerfile for a simple Java Spring Boot app:
FROM eclipse-temurin:17-jre-alpine

# Set working directory inside the container
WORKDIR /app

# Copy the built JAR into the image
COPY target/myapp-1.0.0.jar app.jar

# Expose port 8080 so K8s Services can reach it
EXPOSE 8080

# Health check — K8s liveness probes can use this
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget -qO- http://localhost:8080/actuator/health || exit 1

# Start the application
ENTRYPOINT ["java", "-jar", "app.jar"]`,
    },
    {
      step: 3,
      title: "Building and Tagging Images",
      explanation:
        "You build an image with 'docker build', specifying a tag (-t) that acts as the image's name and version. Tags follow the pattern registry/repository:version. Proper tagging is critical in Kubernetes: K8s pulls images by tag from a registry, and using 'latest' in production is dangerous because it's mutable — always use a specific version tag.",
      code: `# Build an image from the Dockerfile in the current directory:
docker build -t myapp:1.0.0 .

# Build with a registry prefix (required to push to Docker Hub):
docker build -t chippa/myapp:1.0.0 .

# Tag an existing image with an additional tag:
docker tag myapp:1.0.0 myapp:latest

# Push to Docker Hub (requires docker login first):
docker login
docker push chippa/myapp:1.0.0

# Kubernetes will pull this image when it schedules a pod:
# image: chippa/myapp:1.0.0   <- in your pod/deployment YAML`,
    },
    {
      step: 4,
      title: "Container Lifecycle",
      explanation:
        "A container transitions through several states: Created (allocated but not started), Running (process executing), Paused, Stopped/Exited (process ended, filesystem still exists), and Removed (fully deleted). Kubernetes maps these to pod phases (Pending, Running, Succeeded, Failed, Unknown). Understanding container exit codes is vital for debugging K8s pod crashes: exit 0 = clean exit, exit 1 = application error, exit 137 = OOMKilled (Out of Memory).",
      code: `# Full container lifecycle commands:

# Create without starting (rarely needed):
docker create --name test-container nginx:1.25

# Start a stopped container:
docker start my-nginx

# Pause / unpause (freezes process):
docker pause my-nginx
docker unpause my-nginx

# Stop gracefully (SIGTERM, then SIGKILL after 10s):
docker stop my-nginx

# Force kill immediately (SIGKILL):
docker kill my-nginx

# Remove stopped container:
docker rm my-nginx

# See exit code of last run (maps to K8s pod exit codes):
docker inspect my-nginx --format='{{.State.ExitCode}}'
# 0 = success, 1 = error, 137 = OOMKilled`,
    },
    {
      step: 5,
      title: "Inspecting and Debugging Containers",
      explanation:
        "Before moving to Kubernetes, practice debugging containers directly with Docker. The same mental model applies to kubectl commands. 'docker logs' shows stdout/stderr — identical to 'kubectl logs'. 'docker exec' lets you run commands inside a running container — identical to 'kubectl exec'. Understanding these tools at the Docker level makes K8s debugging intuitive.",
      code: `# View container logs (stdout/stderr):
docker logs my-nginx
docker logs -f my-nginx          # follow (stream) logs
docker logs --tail=50 my-nginx   # last 50 lines

# Execute a command inside a running container:
docker exec -it my-nginx /bin/sh   # interactive shell
docker exec my-nginx ls /etc/nginx # one-off command

# Inspect container details (JSON):
docker inspect my-nginx

# View resource usage:
docker stats my-nginx

# Copy files between host and container:
docker cp my-nginx:/etc/nginx/nginx.conf ./nginx.conf
docker cp ./custom.conf my-nginx:/etc/nginx/conf.d/`,
    },
  ],
  keyTakeaways: [
    "An image is an immutable template; a container is a running instance — the same image can spawn many containers.",
    "Dockerfiles define how images are built layer by layer; unchanged layers are cached, speeding up rebuilds.",
    "Always use specific version tags (myapp:1.0.0) instead of 'latest' in production Kubernetes manifests.",
    "Container exit codes reveal crash reasons: 0 = clean, 1 = app error, 137 = OOMKilled — K8s surfaces these in pod status.",
    "docker logs / docker exec are the Docker equivalents of kubectl logs / kubectl exec — the mental model transfers directly.",
    "Images must be pushed to a registry (Docker Hub, ECR, GCR) before Kubernetes worker nodes can pull and run them.",
  ],
  practiceQuestions: [
    mcq(
      "cf-1",
      "What is the difference between a Docker image and a Docker container?",
      [
        "They are the same thing with different names",
        "An image is a running process; a container is a static file on disk",
        "An image is an immutable template; a container is a live running instance of that image",
        "A container is stored in a registry; an image runs on a host",
      ],
      2,
      "Image = class definition (static, immutable, shareable). Container = object instance (live process, mutable at runtime). Many containers can be created from one image."
    ),
    mcq(
      "cf-2",
      "Which Dockerfile instruction sets the process that runs when the container starts?",
      [
        "FROM",
        "RUN",
        "COPY",
        "ENTRYPOINT",
      ],
      3,
      "ENTRYPOINT (and CMD) define the default process. RUN executes commands at build time to install software. COPY adds files from the host. FROM sets the base image."
    ),
    mcq(
      "cf-3",
      "A Kubernetes pod shows 'OOMKilled' status. What does this mean?",
      [
        "The pod was manually deleted by an operator",
        "The container exceeded its memory limit and was killed by the OS kernel",
        "The pod failed a liveness probe three times",
        "The container image could not be pulled from the registry",
      ],
      1,
      "OOMKilled (Out of Memory Killed) means the container's process consumed more memory than its limit and the Linux kernel OOM killer terminated it. This results in container exit code 137."
    ),
    mcq(
      "cf-4",
      "Why is using 'latest' as an image tag discouraged in Kubernetes production deployments?",
      [
        "Kubernetes does not support the 'latest' tag",
        "'latest' is always pulled from the registry even if cached, wasting bandwidth",
        "'latest' is mutable — it can point to different image content over time, making deployments unpredictable and hard to roll back",
        "The 'latest' tag makes images larger",
      ],
      2,
      "'latest' is just a tag that anyone can re-point to a new image version. If K8s pulls 'latest' on node-1 today and on node-2 tomorrow, they could get different images, causing inconsistent behavior. Always pin to a specific digest or version tag."
    ),
    coding(
      "cf-c1",
      "Write a Dockerfile for a Node.js Express application. It should: use node:18-alpine as the base, set /app as the working directory, copy package.json first (for layer caching), run npm install, copy the rest of the source code, expose port 3000, and start the app with 'node server.js'.",
      `FROM ___

WORKDIR ___

# Copy package.json first for better layer caching
COPY ___ .

RUN ___

# Copy the rest of the application
COPY ___ .

EXPOSE ___

CMD ___`,
      `FROM node:18-alpine

WORKDIR /app

# Copy package.json first for better layer caching
COPY package*.json .

RUN npm install --production

# Copy the rest of the application
COPY . .

EXPOSE 3000

CMD ["node", "server.js"]`
    ),
  ],
};

const k8sArchitecture = {
  id: "k8s-architecture",
  title: "Kubernetes Architecture",
  courseId: "kubernetes",
  section: "basics",
  prev: "container-fundamentals",
  next: "k8s-setup",
  introduction:
    "Kubernetes has a distributed architecture split into two main planes: the Control Plane (formerly called the master) which makes all decisions about the cluster, and Worker Nodes which run the actual application workloads. Each component has a specific responsibility, and together they implement the continuous reconciliation loop that makes Kubernetes self-healing and declarative. Understanding what each component does is essential for troubleshooting production issues.",
  realWorldAnalogy: {
    title: "The Restaurant",
    body:
      "The Control Plane is the restaurant's management team. The API Server is the front-of-house manager who takes all orders (API requests) and coordinates everyone. The Scheduler is the floor manager who assigns tables (nodes) to customers (pods) based on availability and preferences. The Controller Manager is the back-office that ensures the right number of staff are on shift (desired vs actual state). etcd is the restaurant's ledger — every order, inventory item, and staff schedule written down as the source of truth. Each Worker Node is a kitchen station: the Kubelet is the station chef who receives orders from management and actually cooks (runs containers), while Kube Proxy is the waiter who routes dishes (network traffic) to the right table.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Control Plane Components",
      explanation:
        "The control plane runs on dedicated master nodes (usually 3 in production for high availability). The API Server is the only component that reads/writes to etcd — all others interact through the API Server. The Scheduler watches for unscheduled pods and assigns them to nodes based on resource requests, node selectors, taints, and affinity rules. The Controller Manager runs many controllers in one process (ReplicaSet controller, Deployment controller, Node controller, etc.), each watching for drift between desired and actual state.",
      code: `# Control plane components and their processes:
#
# +--------------------------------------------------+
# |               CONTROL PLANE NODE                 |
# |                                                  |
# |  kube-apiserver    <- all REST API traffic here  |
# |  kube-scheduler    <- assigns pods to nodes      |
# |  kube-controller-manager  <- reconciliation loop |
# |  etcd              <- cluster state database     |
# |  cloud-controller-manager (cloud providers only) |
# +--------------------------------------------------+

# Check control plane pod health (in kubeadm clusters):
kubectl get pods -n kube-system
kubectl get componentstatuses   # deprecated but still works on many clusters`,
    },
    {
      step: 2,
      title: "etcd — The Cluster Brain",
      explanation:
        "etcd is a distributed, consistent key-value store (based on the Raft consensus algorithm). Every Kubernetes object — every pod, deployment, service, configmap, secret — is stored in etcd as JSON/protobuf. The API Server is the sole writer to etcd; other components never talk to etcd directly. In production, etcd runs as a 3 or 5 node cluster so it can tolerate node failures. Regular etcd backups are critical — without them, a cluster disaster means total state loss.",
      code: `# etcd stores all K8s objects. To inspect etcd directly (on control plane node):
# (Usually done only for debugging — prefer kubectl)

# Using etcdctl to list all keys (requires etcd certs):
ETCDCTL_API=3 etcdctl \
  --endpoints=https://127.0.0.1:2379 \
  --cacert=/etc/kubernetes/pki/etcd/ca.crt \
  --cert=/etc/kubernetes/pki/etcd/server.crt \
  --key=/etc/kubernetes/pki/etcd/server.key \
  get / --prefix --keys-only | head -20

# Backup etcd (run on control plane node):
ETCDCTL_API=3 etcdctl snapshot save /backup/etcd-snapshot.db \
  --endpoints=https://127.0.0.1:2379 \
  --cacert=/etc/kubernetes/pki/etcd/ca.crt \
  --cert=/etc/kubernetes/pki/etcd/server.crt \
  --key=/etc/kubernetes/pki/etcd/server.key`,
    },
    {
      step: 3,
      title: "Worker Node Components",
      explanation:
        "Each worker node runs three main components. The kubelet is an agent that registers the node with the API Server and is responsible for starting/stopping containers on that node as instructed. It continuously reconciles the pod spec assigned to its node with reality. Kube-proxy maintains iptables (or IPVS) rules on each node that implement Kubernetes Services — it ensures that traffic to a Service's ClusterIP is load-balanced across healthy pod endpoints. The Container Runtime (containerd, CRI-O) is what actually creates and runs containers; Docker is no longer used directly in modern K8s clusters.",
      code: `# Worker node components:
#
# +--------------------------------------------------+
# |              WORKER NODE                         |
# |                                                  |
# |  kubelet         <- talks to API Server          |
# |                     manages pods on this node    |
# |  kube-proxy      <- manages iptables / IPVS      |
# |                     for Service networking       |
# |  container runtime  <- containerd or CRI-O       |
# |                        actually runs containers  |
# |                                                  |
# |  [ Pod ]  [ Pod ]  [ Pod ]                       |
# +--------------------------------------------------+

# View kubelet status on a worker node:
systemctl status kubelet

# Check kubelet logs:
journalctl -u kubelet -f --since "5 minutes ago"

# Describe a node to see allocatable resources:
kubectl describe node <node-name>`,
    },
    {
      step: 4,
      title: "How a Pod Gets Scheduled — End to End",
      explanation:
        "When you run 'kubectl apply -f pod.yaml', the API Server saves the pod object to etcd. The Scheduler detects the pod has no assigned node, evaluates all nodes for fitness (enough CPU/memory, correct labels, no taints), and writes the node assignment back to etcd. The kubelet on the chosen node sees the new pod assignment, instructs the container runtime to pull the image and start the container, then reports back pod status. This entire flow typically takes under 2 seconds.",
      code: `# Visualizing the scheduling flow:
#
# kubectl apply -f pod.yaml
#        |
#        v
# API Server --> saves Pod{node: ""} to etcd
#        |
#        v
# Scheduler watches for unscheduled pods
#   - filters nodes (enough resources? right labels? no taints?)
#   - scores remaining nodes (most available resources?)
#   - writes: Pod{node: "worker-node-2"} to etcd via API Server
#        |
#        v
# kubelet on worker-node-2 watches its assigned pods
#   - sees new pod assigned to it
#   - calls containerd: pull image, create container, start
#   - reports status back to API Server -> etcd
#        |
#        v
# kubectl get pod my-pod   # Status: Running

# Watch scheduling events in real time:
kubectl get events --sort-by='.lastTimestamp' -w`,
    },
    {
      step: 5,
      title: "Add-on Components",
      explanation:
        "Beyond core components, every real cluster runs add-ons. CoreDNS provides in-cluster DNS so pods can resolve service names (e.g., 'http://payments-service:8080'). A CNI plugin (Calico, Flannel, Cilium, WeaveNet) implements pod networking — each pod gets its own IP, and the CNI ensures pods on different nodes can communicate. The Metrics Server collects CPU/memory usage and enables 'kubectl top'. An Ingress Controller (nginx, Traefik, AWS ALB) manages HTTP routing into the cluster.",
      code: `# Check running add-ons in kube-system namespace:
kubectl get pods -n kube-system

# Expected output includes:
# NAME                               READY   STATUS
# coredns-xxx                        1/1     Running   <- DNS
# kube-proxy-xxx                     1/1     Running   <- per-node proxy
# calico-node-xxx                    1/1     Running   <- CNI networking
# metrics-server-xxx                 1/1     Running   <- resource metrics

# Test CoreDNS is working (service name resolution):
kubectl run dns-test --image=busybox:1.36 --rm -it --restart=Never \
  -- nslookup kubernetes.default.svc.cluster.local

# Expected: resolves to the ClusterIP of the 'kubernetes' service`,
    },
  ],
  keyTakeaways: [
    "The API Server is the central hub of all communication — every component talks to the cluster through it, never directly to etcd.",
    "etcd is the single source of truth for all cluster state; back it up regularly in production.",
    "The Scheduler picks the best node for a pod based on resource requests, node selectors, taints, and affinity rules.",
    "The kubelet on each worker node ensures the pods assigned to that node are running and reports status back to the API Server.",
    "Kube-proxy implements Service networking by maintaining iptables/IPVS rules to load-balance traffic to pod endpoints.",
    "CoreDNS and a CNI plugin are essential add-ons — without them, pod DNS and cross-node networking don't work.",
  ],
  practiceQuestions: [
    mcq(
      "ka-1",
      "Which component is the only one that reads and writes directly to etcd?",
      [
        "kubelet",
        "kube-scheduler",
        "kube-apiserver",
        "kube-controller-manager",
      ],
      2,
      "The API Server is the sole gatekeeper to etcd. All other components — scheduler, controller manager, kubelet — interact with the cluster by calling the API Server's REST API, never etcd directly."
    ),
    mcq(
      "ka-2",
      "What is the role of the kube-scheduler?",
      [
        "Runs application containers on worker nodes",
        "Maintains iptables rules for Service networking",
        "Watches for pods with no assigned node and selects the best node for them",
        "Synchronizes cluster state with external cloud providers",
      ],
      2,
      "The scheduler watches for newly created pods that have no nodeName set. It evaluates nodes for fitness and capacity, scores them, and writes the node assignment for the pod. It does NOT start containers — that is the kubelet's job."
    ),
    mcq(
      "ka-3",
      "A pod is stuck in 'Pending' state for a long time. Which component's behavior should you investigate first?",
      [
        "CoreDNS",
        "kube-proxy",
        "kube-scheduler",
        "container runtime",
      ],
      2,
      "'Pending' means the pod exists in etcd but hasn't been assigned to a node yet. The scheduler is responsible for this assignment. Common causes: insufficient resources on all nodes, unsatisfiable node selectors, or taints with no matching tolerations."
    ),
    mcq(
      "ka-4",
      "What does kube-proxy do on each worker node?",
      [
        "Pulls container images from registries",
        "Monitors pod health and restarts failed containers",
        "Manages iptables or IPVS rules to implement Kubernetes Service load balancing",
        "Distributes kubeconfig credentials to pods",
      ],
      2,
      "Kube-proxy watches Service and Endpoints objects in the API Server and programs the node's iptables (or IPVS) rules to forward traffic destined for a Service's ClusterIP to one of the healthy pod IPs backing that service."
    ),
    coding(
      "ka-c1",
      "Write the kubectl commands to: (1) list all pods running in the 'kube-system' namespace, (2) describe the node named 'worker-node-1' to see its capacity and conditions, and (3) watch cluster events sorted by time to observe scheduling activity.",
      `# 1. List pods in the kube-system namespace
___

# 2. Describe node worker-node-1
___

# 3. Watch events sorted by timestamp
___`,
      `# 1. List pods in the kube-system namespace
kubectl get pods -n kube-system

# 2. Describe node worker-node-1
kubectl describe node worker-node-1

# 3. Watch events sorted by timestamp
kubectl get events --sort-by='.lastTimestamp' -w`
    ),
  ],
};

const k8sSetup = {
  id: "k8s-setup",
  title: "Kubernetes Setup",
  courseId: "kubernetes",
  section: "basics",
  prev: "k8s-architecture",
  next: "kubectl-commands",
  introduction:
    "Before you can practice Kubernetes, you need a cluster. For local development and learning, Minikube is the standard choice — it spins up a single-node K8s cluster inside a VM or container on your laptop. kubectl is the command-line tool you use to interact with any Kubernetes cluster. Getting these tools installed and configured correctly is the foundation for everything that follows.",
  realWorldAnalogy: {
    title: "The Practice Kitchen",
    body:
      "A professional chef trains in a practice kitchen that mirrors the real restaurant but is small and forgiving. Minikube is your practice kitchen — it runs a real Kubernetes cluster (same API, same objects) but on your laptop instead of 100 production servers. kubectl is your set of kitchen tools (knife, spatula, thermometer). Once you're comfortable in the practice kitchen with your tools, you use the exact same tools in the real restaurant — only the scale changes, not the technique.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Installing kubectl",
      explanation:
        "kubectl is the Kubernetes CLI. It reads a config file (~/.kube/config) to know which cluster to talk to and authenticates your requests to the API Server. It must be installed before or alongside Minikube. The kubectl version should be within one minor version of your cluster version (e.g., kubectl 1.29 works with cluster 1.28–1.30).",
      code: `# --- macOS (Homebrew) ---
brew install kubectl

# --- Linux ---
curl -LO "https://dl.k8s.io/release/\$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
chmod +x kubectl
sudo mv kubectl /usr/local/bin/

# --- Windows (Chocolatey) ---
choco install kubernetes-cli

# Verify installation:
kubectl version --client
# Client Version: v1.29.0

# Check kubectl is configured (may fail until cluster is running):
kubectl config view`,
    },
    {
      step: 2,
      title: "Installing and Starting Minikube",
      explanation:
        "Minikube creates a local Kubernetes cluster using a VM (VirtualBox, HyperV) or a container (Docker) as the cluster node. The Docker driver is the easiest to set up — it runs the entire K8s node inside a Docker container. 'minikube start' downloads the K8s binaries, creates the node, and automatically configures kubectl to point to the new cluster. First start takes 3–5 minutes; subsequent starts are faster.",
      code: `# --- macOS (Homebrew) ---
brew install minikube

# --- Linux ---
curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64
sudo install minikube-linux-amd64 /usr/local/bin/minikube

# --- Windows (Chocolatey) ---
choco install minikube

# Start Minikube with Docker driver (recommended):
minikube start --driver=docker

# Start with specific Kubernetes version:
minikube start --kubernetes-version=v1.29.0

# Start with more resources for running multiple services:
minikube start --cpus=4 --memory=8192

# Verify cluster is running:
minikube status
kubectl get nodes
# NAME       STATUS   ROLES           AGE   VERSION
# minikube   Ready    control-plane   2m    v1.29.0`,
    },
    {
      step: 3,
      title: "Configuring kubectl Contexts",
      explanation:
        "A kubeconfig file (~/.kube/config) can hold credentials and endpoint info for multiple clusters. A 'context' ties together a cluster, a user, and a namespace. When you have a local Minikube cluster and a remote GKE cluster, you switch between them with 'kubectl config use-context'. This is how developers work across dev, staging, and production clusters safely.",
      code: `# View your current kubeconfig with all contexts:
kubectl config view

# List all contexts (clusters you can switch between):
kubectl config get-contexts

# CURRENT   NAME        CLUSTER     AUTHINFO    NAMESPACE
# *         minikube    minikube    minikube    default
#           prod-gke    gke-prod    gke-admin   production

# Switch to a different context:
kubectl config use-context prod-gke

# Switch back to Minikube:
kubectl config use-context minikube

# Set a default namespace for the current context:
kubectl config set-context --current --namespace=my-namespace

# Add a new cluster to kubeconfig (example):
kubectl config set-cluster my-cluster --server=https://1.2.3.4:6443
kubectl config set-credentials my-user --token=abc123
kubectl config set-context my-context --cluster=my-cluster --user=my-user`,
    },
    {
      step: 4,
      title: "Minikube Add-ons and Useful Commands",
      explanation:
        "Minikube ships with optional add-ons that you can enable to get features like the Kubernetes Dashboard, Ingress controller, and Metrics Server. The Dashboard provides a web UI to browse and manage cluster objects visually. The Ingress add-on lets you test Ingress resources locally. minikube tunnel creates a network route so you can access LoadBalancer services from your host machine.",
      code: `# List available add-ons:
minikube addons list

# Enable the Kubernetes Dashboard:
minikube addons enable dashboard
minikube addons enable metrics-server
minikube addons enable ingress

# Open the dashboard in your browser:
minikube dashboard

# Get the Minikube cluster IP (for NodePort access):
minikube ip
# 192.168.49.2

# Create a tunnel for LoadBalancer services (run in separate terminal):
minikube tunnel

# SSH into the Minikube node for debugging:
minikube ssh

# Stop and delete the cluster:
minikube stop    # stops but preserves state
minikube delete  # destroys everything`,
    },
    {
      step: 5,
      title: "Verifying Your Setup",
      explanation:
        "After installation, run a quick sanity check: deploy a test application and verify it is accessible. This confirms that the API Server, Scheduler, kubelet, and networking are all working. Deploying nginx and using 'kubectl port-forward' to access it locally is the canonical 'hello world' for a new K8s cluster.",
      code: `# Full verification workflow after Minikube setup:

# Step 1: Check nodes are Ready
kubectl get nodes
# NAME       STATUS   ROLES           AGE
# minikube   Ready    control-plane   5m

# Step 2: Check core system pods are Running
kubectl get pods -n kube-system

# Step 3: Deploy a test nginx pod
kubectl run nginx-test --image=nginx:1.25 --port=80

# Step 4: Wait for it to be Running
kubectl get pod nginx-test -w
# NAME         READY   STATUS    RESTARTS   AGE
# nginx-test   1/1     Running   0          30s

# Step 5: Forward local port 8080 to the pod's port 80
kubectl port-forward pod/nginx-test 8080:80

# Step 6: In another terminal, test the connection:
curl http://localhost:8080
# Should return nginx HTML

# Clean up:
kubectl delete pod nginx-test`,
    },
  ],
  keyTakeaways: [
    "Minikube provides a full single-node Kubernetes cluster on your laptop — the same API as production, just smaller.",
    "kubectl reads ~/.kube/config to find cluster endpoints and credentials; 'kubectl config use-context' switches between clusters.",
    "Keep kubectl within one minor version of your cluster version to avoid API incompatibilities.",
    "minikube addons enable dashboard/metrics-server/ingress activates common add-ons needed for realistic local testing.",
    "minikube tunnel is required to access LoadBalancer-type Services from your host on macOS and Windows.",
    "Always verify setup with 'kubectl get nodes' and 'kubectl get pods -n kube-system' before starting to deploy workloads.",
  ],
  practiceQuestions: [
    mcq(
      "ks-1",
      "What file does kubectl use to know which cluster to connect to and how to authenticate?",
      [
        "/etc/kubernetes/admin.conf",
        "~/.kube/config (the kubeconfig file)",
        "/var/lib/kubelet/config.yaml",
        "~/.docker/config.json",
      ],
      1,
      "kubectl reads ~/.kube/config by default (override with KUBECONFIG env var or --kubeconfig flag). This file stores cluster endpoints, CA certificates, and user credentials for one or more clusters, organized into contexts."
    ),
    mcq(
      "ks-2",
      "You have contexts for 'minikube' and 'prod-gke' in your kubeconfig. Which command switches kubectl to use the production cluster?",
      [
        "kubectl set context prod-gke",
        "kubectl config use-context prod-gke",
        "kubectl connect prod-gke",
        "minikube start --context=prod-gke",
      ],
      1,
      "'kubectl config use-context <name>' sets the active context. After this, all kubectl commands target that cluster until you switch again."
    ),
    mcq(
      "ks-3",
      "Why would you use 'minikube tunnel' on macOS?",
      [
        "To SSH into the Minikube VM",
        "To enable the Kubernetes dashboard",
        "To route traffic from your host to LoadBalancer-type Services, which otherwise get no external IP on macOS",
        "To upgrade the Kubernetes version inside Minikube",
      ],
      2,
      "On macOS and Windows, Minikube runs inside a VM or container, so LoadBalancer Services can't get a real IP accessible from the host. 'minikube tunnel' creates a network route that assigns a reachable IP to LoadBalancer services."
    ),
    mcq(
      "ks-4",
      "What does 'kubectl port-forward pod/my-pod 8080:80' do?",
      [
        "Opens port 80 on the pod so external traffic can reach it permanently",
        "Creates a Kubernetes Service that maps port 8080 to pod port 80",
        "Tunnels traffic from localhost:8080 on your machine to port 80 inside my-pod for the duration of the command",
        "Changes the container's EXPOSE declaration to use port 8080",
      ],
      2,
      "port-forward creates a temporary tunnel from your local machine to a pod (or service/deployment). It's for debugging, not production traffic. The tunnel closes when you Ctrl+C the command."
    ),
    coding(
      "ks-c1",
      "Write the commands to: (1) start Minikube with 2 CPUs and 4096 MB of memory using the Docker driver, (2) enable the metrics-server add-on, (3) verify the cluster node is Ready, and (4) check all pods in kube-system are running.",
      `# 1. Start Minikube with 2 CPUs, 4096MB, Docker driver
___

# 2. Enable metrics-server add-on
___

# 3. Verify the node is Ready
___

# 4. Check kube-system pods are Running
___`,
      `# 1. Start Minikube with 2 CPUs, 4096MB, Docker driver
minikube start --driver=docker --cpus=2 --memory=4096

# 2. Enable metrics-server add-on
minikube addons enable metrics-server

# 3. Verify the node is Ready
kubectl get nodes

# 4. Check kube-system pods are Running
kubectl get pods -n kube-system`
    ),
  ],
};

const kubectlCommands = {
  id: "kubectl-commands",
  title: "Basic kubectl Commands",
  courseId: "kubernetes",
  section: "basics",
  prev: "k8s-setup",
  next: "pods",
  introduction:
    "kubectl is the Swiss Army knife for Kubernetes — you use it to inspect, create, modify, and delete every resource in a cluster. Mastering a core set of kubectl commands lets you deploy applications, troubleshoot failures, inspect running workloads, and manage configuration entirely from the command line. The commands follow a consistent pattern: 'kubectl [verb] [resource-type] [name] [flags]'.",
  realWorldAnalogy: {
    title: "The Control Tower",
    body:
      "kubectl is the air traffic controller's console. Just as a controller can check which flights are airborne (kubectl get), inspect a specific flight's details like altitude and destination (kubectl describe), issue clearance for a new flight (kubectl apply/create), redirect a flight (kubectl edit), or tell a flight to land and clear the runway (kubectl delete), you use kubectl to observe and control every workload in your Kubernetes cluster. The controller never touches the planes directly — they communicate through a standardized protocol (REST API), just as kubectl sends YAML-defined intent to the Kubernetes API Server.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Getting Resources — kubectl get",
      explanation:
        "The most frequent kubectl command is 'get', which lists one or more resources. Key flags: '-o wide' adds extra columns like node and IP; '-o yaml' dumps the full object as YAML (great for understanding the object model); '-w' watches for changes in real time; '-n' specifies a namespace; '--all-namespaces' or '-A' searches across all namespaces. You can get multiple resource types at once.",
      code: `# List all pods in the current namespace:
kubectl get pods

# Wide output (shows node, IP):
kubectl get pods -o wide
# NAME          READY   STATUS    RESTARTS   AGE   IP           NODE
# nginx-7f8d9   1/1     Running   0          2m    10.244.0.5   minikube

# Get pods across ALL namespaces:
kubectl get pods -A

# Get the full YAML of a pod:
kubectl get pod nginx-7f8d9 -o yaml

# Watch pods for changes (Ctrl+C to stop):
kubectl get pods -w

# Get multiple resource types at once:
kubectl get pods,services,deployments

# Get a specific resource by name:
kubectl get pod nginx-7f8d9`,
    },
    {
      step: 2,
      title: "Inspecting Resources — kubectl describe",
      explanation:
        "While 'get' gives a summary table, 'describe' outputs a detailed human-readable report about a specific object, including its events. The Events section at the bottom of 'kubectl describe pod' is the most valuable debugging tool — it shows exactly what happened: image pull attempts, scheduling decisions, liveness probe failures, OOM kills. Always run 'kubectl describe pod <name>' first when a pod isn't starting correctly.",
      code: `# Describe a pod — the most useful debugging command:
kubectl describe pod nginx-7f8d9

# Key sections in the output:
# Name, Namespace, Node: basic placement info
# Labels/Annotations: metadata
# Status, IP: current state
# Containers: image, ports, resource limits, env vars
# Conditions: Ready, ContainersReady, etc.
# Volumes: mounted volumes
# Events: <-- most important for debugging
#   Type     Reason      Message
#   Normal   Scheduled   Successfully assigned to minikube
#   Normal   Pulling     Pulling image "nginx:1.25"
#   Normal   Pulled      Successfully pulled image
#   Normal   Created     Created container nginx
#   Normal   Started     Started container nginx

# Describe a node to see capacity and allocated resources:
kubectl describe node minikube

# Describe a service:
kubectl describe service my-service`,
    },
    {
      step: 3,
      title: "Creating Resources — kubectl apply vs create",
      explanation:
        "'kubectl apply -f file.yaml' is the declarative approach and what you should use in practice. It creates the resource if it doesn't exist, and updates it if it does — by computing a diff and applying changes. 'kubectl create -f file.yaml' is imperative and fails if the resource already exists. 'kubectl apply' is idempotent and safe to re-run. Many kubectl create sub-commands can generate YAML for you without hitting the cluster.",
      code: `# Apply a YAML manifest (create or update):
kubectl apply -f pod.yaml

# Apply all YAML files in a directory:
kubectl apply -f ./manifests/

# Apply from a URL:
kubectl apply -f https://raw.githubusercontent.com/example/repo/main/deploy.yaml

# Imperative create (fails if resource exists):
kubectl create -f pod.yaml

# Generate YAML without applying (dry-run):
kubectl create deployment my-app --image=nginx:1.25 --dry-run=client -o yaml

# This is great for scaffolding — generate and then edit:
kubectl create deployment my-app --image=nginx:1.25 --dry-run=client -o yaml > deployment.yaml
# Then edit deployment.yaml and apply it:
kubectl apply -f deployment.yaml`,
    },
    {
      step: 4,
      title: "Viewing Logs and Exec — kubectl logs & exec",
      explanation:
        "'kubectl logs' streams stdout/stderr from a container — this is how you see your application's log output. For multi-container pods, specify the container with -c. 'kubectl exec' runs a command inside a running container, just like 'docker exec'. These two commands are your primary debugging tools after a pod is running. Combine with '-n namespace' when working with non-default namespaces.",
      code: `# View pod logs (stdout/stderr):
kubectl logs my-pod

# Follow (stream) logs in real time:
kubectl logs -f my-pod

# Last 100 lines:
kubectl logs --tail=100 my-pod

# Logs since 1 hour ago:
kubectl logs --since=1h my-pod

# Logs for a specific container in a multi-container pod:
kubectl logs my-pod -c sidecar-container

# Logs for all pods matching a label (very useful for deployments):
kubectl logs -l app=my-app --all-containers=true

# Execute an interactive shell in a running pod:
kubectl exec -it my-pod -- /bin/bash

# Execute a single command:
kubectl exec my-pod -- ls /app

# Execute in a specific container:
kubectl exec -it my-pod -c main-container -- /bin/sh`,
    },
    {
      step: 5,
      title: "Deleting and Editing Resources",
      explanation:
        "'kubectl delete' removes resources. Use '-f file.yaml' to delete exactly what you created, or specify by type and name. Add '--grace-period=0 --force' only in emergencies — it bypasses the normal 30-second SIGTERM grace period. 'kubectl edit' opens the resource's YAML in your $EDITOR for live editing. 'kubectl patch' applies a partial update without a full YAML file — useful for quick flag changes.",
      code: `# Delete a resource by manifest (mirror of apply):
kubectl delete -f pod.yaml

# Delete by type and name:
kubectl delete pod my-pod
kubectl delete deployment my-deployment

# Delete all pods matching a label:
kubectl delete pods -l app=old-app

# Delete everything in a namespace:
kubectl delete all --all -n staging

# Force delete a stuck pod (last resort):
kubectl delete pod my-pod --grace-period=0 --force

# Edit a live resource (opens in $EDITOR):
kubectl edit deployment my-deployment

# Patch a resource (change image without editing full YAML):
kubectl patch deployment my-deployment \
  -p '{"spec":{"template":{"spec":{"containers":[{"name":"app","image":"myapp:2.0"}]}}}}'

# Scale a deployment directly:
kubectl scale deployment my-deployment --replicas=5`,
    },
  ],
  keyTakeaways: [
    "'kubectl get -o yaml' is invaluable for understanding the full object model and seeing default values K8s adds.",
    "The Events section in 'kubectl describe pod' is the first place to look when a pod isn't starting or crashing.",
    "Always prefer 'kubectl apply' over 'kubectl create' for idempotent, declarative resource management.",
    "Use '--dry-run=client -o yaml' to generate a YAML scaffold for any resource type without hitting the cluster.",
    "'kubectl logs -l app=myapp' lets you aggregate logs from all pods of a deployment in one command.",
    "kubectl exec -it pod -- /bin/sh gives you a shell inside a running container for interactive debugging.",
  ],
  practiceQuestions: [
    mcq(
      "kc-1",
      "Which kubectl command shows detailed information about a pod including its Events section?",
      [
        "kubectl get pod my-pod -o wide",
        "kubectl describe pod my-pod",
        "kubectl logs my-pod",
        "kubectl inspect pod my-pod",
      ],
      1,
      "'kubectl describe' outputs a rich human-readable report including labels, status, container details, volumes, and — most importantly for debugging — the Events section showing what Kubernetes did to the pod."
    ),
    mcq(
      "kc-2",
      "What is the key difference between 'kubectl apply' and 'kubectl create'?",
      [
        "apply only works with YAML files; create works with JSON too",
        "apply is declarative and idempotent (creates or updates); create is imperative and fails if the resource already exists",
        "create is newer and preferred; apply is deprecated",
        "apply requires a running cluster; create works offline",
      ],
      1,
      "'kubectl apply' computes a three-way merge between the current state, the previous applied config, and the new config, then patches the difference. 'kubectl create' is a one-shot create that errors out if the object already exists."
    ),
    mcq(
      "kc-3",
      "How do you stream logs from all pods that have the label 'app=payment-service' across all namespaces?",
      [
        "kubectl logs --all payment-service",
        "kubectl logs -l app=payment-service --all-containers=true -A",
        "kubectl get logs app=payment-service -A",
        "kubectl describe pods -l app=payment-service",
      ],
      1,
      "The -l flag filters by label selector, --all-containers=true includes logs from every container in matched pods, and -A searches all namespaces. This is the canonical way to tail logs for a multi-pod deployment."
    ),
    mcq(
      "kc-4",
      "You want to generate a Deployment YAML scaffold without creating anything in the cluster. Which command does this?",
      [
        "kubectl create deployment myapp --image=nginx --preview -o yaml",
        "kubectl create deployment myapp --image=nginx --dry-run=client -o yaml",
        "kubectl apply deployment myapp --image=nginx --template -o yaml",
        "kubectl generate deployment myapp --image=nginx -o yaml",
      ],
      1,
      "--dry-run=client processes the command locally without sending it to the API Server. Combined with -o yaml, it prints the YAML that would have been created — perfect for generating scaffolds."
    ),
    coding(
      "kc-c1",
      "Write the kubectl commands to perform the following debugging workflow: (1) list all pods in the 'production' namespace with wide output, (2) describe a pod named 'api-server-7d9f8' in the production namespace, (3) stream the last 50 log lines from the 'api' container in that pod, and (4) open an interactive shell in the same pod and container.",
      `# 1. List pods in 'production' namespace with wide output
___

# 2. Describe pod 'api-server-7d9f8' in production namespace
___

# 3. Stream last 50 log lines from the 'api' container
___

# 4. Open interactive shell in the 'api' container
___`,
      `# 1. List pods in 'production' namespace with wide output
kubectl get pods -n production -o wide

# 2. Describe pod 'api-server-7d9f8' in production namespace
kubectl describe pod api-server-7d9f8 -n production

# 3. Stream last 50 log lines from the 'api' container
kubectl logs -f api-server-7d9f8 -c api --tail=50 -n production

# 4. Open interactive shell in the 'api' container
kubectl exec -it api-server-7d9f8 -c api -n production -- /bin/sh`
    ),
  ],
};

const pods = {
  id: "pods",
  title: "Pods",
  courseId: "kubernetes",
  section: "basics",
  prev: "kubectl-commands",
  next: "replicasets",
  introduction:
    "A Pod is the smallest and most fundamental deployable unit in Kubernetes. It represents one or more containers that share the same network namespace and storage volumes, meaning they communicate over localhost and can share files. Understanding Pods deeply — their lifecycle, their YAML structure, and when to use multi-container patterns — is essential because every higher-level object (ReplicaSet, Deployment, StatefulSet) ultimately manages Pods.",
  realWorldAnalogy: {
    title: "The Spaceship Crew Cabin",
    body:
      "A Pod is like a crew cabin on a spaceship. The cabin has one main astronaut (your primary container) and possibly support crew in the same room — a co-pilot, a medic (sidecar containers). Everyone in the cabin shares the same life support system (network interface, IP address) and communicates face-to-face (localhost). They also share storage lockers (volumes). The cabin is the unit that gets assigned to a space station module (node). If the cabin is destroyed, all crew are lost together — but mission control (ReplicaSet) will dispatch a new cabin automatically.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "What is a Pod and Why This Abstraction",
      explanation:
        "Kubernetes chose the Pod as its atomic unit rather than a single container because some applications naturally consist of tightly coupled helper processes — a web server and a log shipper, or a main app and a config refresher. These processes need to share localhost networking and disk. Wrapping them in a Pod gives them co-location guarantees and shared lifecycle. In practice, most Pods have exactly one container. Multi-container patterns (sidecar, ambassador, adapter) are used thoughtfully.",
      code: `# Single-container Pod (most common case):
apiVersion: v1
kind: Pod
metadata:
  name: nginx-pod
  labels:
    app: nginx
    environment: dev
spec:
  containers:
    - name: nginx
      image: nginx:1.25
      ports:
        - containerPort: 80
      resources:
        requests:
          memory: "64Mi"
          cpu: "250m"
        limits:
          memory: "128Mi"
          cpu: "500m"`,
    },
    {
      step: 2,
      title: "Pod Lifecycle and Phases",
      explanation:
        "Pods move through phases: Pending (accepted by K8s, waiting to be scheduled or for image pull), Running (at least one container is running), Succeeded (all containers exited with code 0), Failed (at least one container exited with non-zero code), and Unknown (node lost contact). A pod's conditions (Initialized, Ready, ContainersReady, PodScheduled) give finer detail. 'Ready' means all containers passed their readiness probes — only then does a Service route traffic to the pod.",
      code: `# Check pod phase and conditions:
kubectl get pod nginx-pod
# NAME        READY   STATUS    RESTARTS   AGE
# nginx-pod   1/1     Running   0          5m

# Detailed phase and conditions:
kubectl get pod nginx-pod -o yaml | grep -A 20 "status:"
# status:
#   phase: Running
#   conditions:
#   - type: Initialized    status: "True"
#   - type: Ready          status: "True"    <-- traffic routes here
#   - type: ContainersReady status: "True"
#   - type: PodScheduled   status: "True"
#   containerStatuses:
#   - name: nginx
#     state:
#       running:
#         startedAt: "2024-01-15T10:00:00Z"
#     ready: true
#     restartCount: 0`,
    },
    {
      step: 3,
      title: "Liveness and Readiness Probes",
      explanation:
        "Kubernetes uses probes to determine pod health. A liveness probe checks if the container is alive — failure triggers a container restart. A readiness probe checks if the container is ready to serve traffic — failure removes the pod from Service endpoints without restarting it. A startup probe gives slow-starting applications extra time before liveness checks begin. These probes are critical in production to prevent traffic from reaching broken or still-initializing containers.",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: app-with-probes
spec:
  containers:
    - name: app
      image: myapp:1.0
      ports:
        - containerPort: 8080

      # Startup probe: K8s waits up to 5*60=300s for app to start
      startupProbe:
        httpGet:
          path: /health
          port: 8080
        failureThreshold: 30
        periodSeconds: 10

      # Readiness probe: remove from Service if this fails
      readinessProbe:
        httpGet:
          path: /ready
          port: 8080
        initialDelaySeconds: 5
        periodSeconds: 10
        failureThreshold: 3

      # Liveness probe: restart container if this fails
      livenessProbe:
        httpGet:
          path: /health
          port: 8080
        initialDelaySeconds: 15
        periodSeconds: 20
        failureThreshold: 3`,
    },
    {
      step: 4,
      title: "Multi-Container Pod Patterns",
      explanation:
        "When two containers in a Pod share the same network (same IP, same localhost) and can share volumes, powerful patterns emerge. The Sidecar pattern adds a helper alongside the main container (e.g., a Fluentd log shipper reading the app's log files via a shared volume). The Init Container pattern runs setup containers to completion before the main container starts (e.g., waiting for a database to be ready). Init containers run in sequence and must succeed before the pod reaches Running.",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: app-with-sidecar
spec:
  # Init container runs first, must complete before main starts:
  initContainers:
    - name: wait-for-db
      image: busybox:1.36
      command:
        - sh
        - -c
        - |
          until nc -z postgres-service 5432; do
            echo "Waiting for PostgreSQL..."
            sleep 2
          done
          echo "PostgreSQL is ready!"

  containers:
    # Main application container:
    - name: app
      image: myapp:1.0
      ports:
        - containerPort: 8080
      volumeMounts:
        - name: logs
          mountPath: /var/log/app

    # Sidecar: ships logs from shared volume to Elasticsearch:
    - name: log-shipper
      image: fluent/fluentd:v1.16
      volumeMounts:
        - name: logs
          mountPath: /var/log/app
          readOnly: true

  volumes:
    - name: logs
      emptyDir: {}   # shared between containers in the pod`,
    },
    {
      step: 5,
      title: "Environment Variables and Resource Limits",
      explanation:
        "Containers in a Pod receive configuration via environment variables (env), ConfigMaps (envFrom), and Secrets. Resource requests tell the scheduler the minimum resources a container needs for placement decisions. Resource limits are enforced at runtime — exceeding the memory limit triggers OOMKilled; exceeding the CPU limit causes throttling (not a kill). Setting requests and limits is required for good cluster bin-packing and preventing runaway containers from starving neighbors.",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: configured-app
spec:
  containers:
    - name: app
      image: myapp:1.0
      env:
        # Direct key-value:
        - name: APP_ENV
          value: "production"
        # From a ConfigMap key:
        - name: DB_HOST
          valueFrom:
            configMapKeyRef:
              name: app-config
              key: database.host
        # From a Secret key:
        - name: DB_PASSWORD
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: db-password
        # Downward API: inject pod metadata into container:
        - name: POD_NAME
          valueFrom:
            fieldRef:
              fieldPath: metadata.name
        - name: POD_NAMESPACE
          valueFrom:
            fieldRef:
              fieldPath: metadata.namespace
      resources:
        requests:
          memory: "256Mi"   # Scheduler uses this for placement
          cpu: "500m"       # 500m = 0.5 CPU cores
        limits:
          memory: "512Mi"   # OOMKilled if exceeded
          cpu: "1000m"      # Throttled (not killed) if exceeded`,
    },
  ],
  keyTakeaways: [
    "A Pod is the atomic unit of deployment — one or more tightly coupled containers sharing a network and volumes.",
    "Pods are ephemeral: they are not restarted in place after failure; instead, controllers (ReplicaSet/Deployment) create new pods.",
    "Liveness probes trigger container restarts on failure; readiness probes remove pods from Service endpoints without restarting.",
    "Init containers run sequentially before the main containers start, perfect for waiting on dependencies.",
    "Always set resource requests and limits so the scheduler can make good placement decisions and prevent noisy-neighbor problems.",
    "In multi-container pods, containers communicate over localhost and share volumes — but each has its own process namespace.",
  ],
  practiceQuestions: [
    mcq(
      "po-1",
      "Two containers in the same Pod want to communicate. What hostname/IP do they use?",
      [
        "The pod's ClusterIP assigned by a Service",
        "localhost (127.0.0.1), because they share the same network namespace",
        "The pod's IP address, which is the same for both",
        "They cannot communicate directly — they need a Service",
      ],
      1,
      "Containers in the same Pod share one network namespace — they have the same IP address and can communicate over localhost on different port numbers. This is the fundamental property that makes co-location in a Pod useful."
    ),
    mcq(
      "po-2",
      "What is the difference between a liveness probe and a readiness probe?",
      [
        "They are identical — just different names for the same thing",
        "Liveness probe failure restarts the container; readiness probe failure removes the pod from Service endpoints without restarting",
        "Readiness probe failure restarts the container; liveness probe failure removes the pod from Service endpoints",
        "Liveness probes run at startup only; readiness probes run continuously",
      ],
      1,
      "Liveness = is the container alive? (restart on failure). Readiness = is the container ready to serve traffic? (pull from Service load balancer on failure, no restart). This distinction prevents both broken containers from serving traffic and circular restart loops during slow initialization."
    ),
    mcq(
      "po-3",
      "A Pod's status shows 'OOMKilled'. What is the correct interpretation and fix?",
      [
        "The pod was killed by a node taint; add a toleration to fix it",
        "The container tried to use more memory than its limit; increase the memory limit or fix the memory leak",
        "The pod failed its liveness probe three times; adjust the probe timing",
        "The image could not be pulled; check the image name and registry credentials",
      ],
      1,
      "OOMKilled means the Linux kernel's OOM killer terminated the container process because it exceeded its memory limit. Fix by either raising the memory limit in resources.limits.memory, or investigating and fixing a memory leak in the application."
    ),
    mcq(
      "po-4",
      "What is the purpose of an init container?",
      [
        "To run alongside the main container as a sidecar for monitoring",
        "To run to completion before the main containers start, useful for setup tasks like waiting for dependencies",
        "To replace the main container if it crashes",
        "To run periodically on a schedule inside the pod",
      ],
      1,
      "Init containers run sequentially before any main container starts and must all succeed for the pod to proceed to Running. They are perfect for waiting on a database to be ready, running migrations, cloning git repos, or fetching secrets before the main app needs them."
    ),
    coding(
      "po-c1",
      "Write a complete Pod YAML manifest for a Java Spring Boot application with the following requirements: image 'mycompany/api-service:2.1.0', port 8080, memory request 256Mi / limit 512Mi, cpu request 250m / limit 500m, an environment variable APP_ENV with value 'production', a readiness probe on HTTP path /actuator/health/readiness with initial delay 20s, and a liveness probe on HTTP path /actuator/health/liveness with initial delay 30s.",
      `apiVersion: v1
kind: Pod
metadata:
  name: api-service-pod
spec:
  containers:
    - name: api-service
      image: ___
      ports:
        ___
      resources:
        requests:
          ___
        limits:
          ___
      env:
        ___
      readinessProbe:
        ___
      livenessProbe:
        ___`,
      `apiVersion: v1
kind: Pod
metadata:
  name: api-service-pod
  labels:
    app: api-service
spec:
  containers:
    - name: api-service
      image: mycompany/api-service:2.1.0
      ports:
        - containerPort: 8080
      resources:
        requests:
          memory: "256Mi"
          cpu: "250m"
        limits:
          memory: "512Mi"
          cpu: "500m"
      env:
        - name: APP_ENV
          value: "production"
      readinessProbe:
        httpGet:
          path: /actuator/health/readiness
          port: 8080
        initialDelaySeconds: 20
        periodSeconds: 10
        failureThreshold: 3
      livenessProbe:
        httpGet:
          path: /actuator/health/liveness
          port: 8080
        initialDelaySeconds: 30
        periodSeconds: 20
        failureThreshold: 3`
    ),
  ],
};

const replicaSets = {
  id: "replicasets",
  title: "ReplicaSets",
  courseId: "kubernetes",
  section: "basics",
  prev: "pods",
  next: "deployments",
  introduction:
    "A ReplicaSet ensures that a specified number of Pod replicas are running at all times. If a pod crashes or a node fails, the ReplicaSet controller immediately creates a replacement. If you manually delete a pod that belongs to a ReplicaSet, it gets recreated. This self-healing behavior is one of Kubernetes' most powerful features. In practice, you rarely create ReplicaSets directly — Deployments manage them — but understanding ReplicaSets is essential for understanding how Deployments work.",
  realWorldAnalogy: {
    title: "The Factory Floor Manager",
    body:
      "A ReplicaSet is like a factory floor manager responsible for keeping a specific number of workers at their stations. If the manager is told 'keep 3 workers on the assembly line at all times' and one worker calls in sick (pod crashes) or leaves for another department (node failure), the manager immediately calls in a replacement. Conversely, if someone adds a 4th worker without authorization, the manager sends them home. The manager doesn't care which specific individuals fill the slots — only that the count is always exactly what was specified.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "ReplicaSet YAML Structure",
      explanation:
        "A ReplicaSet spec has three key fields: replicas (desired count), selector (which pods it owns), and template (the pod blueprint to create when more replicas are needed). The selector uses matchLabels to find pods — any pod with matching labels is considered 'owned' by this ReplicaSet, even pods created manually. This is why labels in the template's metadata must exactly match the selector.",
      code: `apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: nginx-replicaset
  labels:
    app: nginx
spec:
  # Desired number of pod replicas:
  replicas: 3

  # Selector: which pods does this RS own?
  selector:
    matchLabels:
      app: nginx      # Must match template labels below
      tier: frontend

  # Template: blueprint for creating new pods:
  template:
    metadata:
      labels:
        app: nginx      # Must match selector above
        tier: frontend
    spec:
      containers:
        - name: nginx
          image: nginx:1.25
          ports:
            - containerPort: 80
          resources:
            requests:
              memory: "64Mi"
              cpu: "100m"
            limits:
              memory: "128Mi"
              cpu: "200m"`,
    },
    {
      step: 2,
      title: "How the Self-Healing Loop Works",
      explanation:
        "The ReplicaSet controller runs in the Controller Manager and continuously compares desired replicas to actual pods matching the selector. If actual < desired, it creates pods from the template. If actual > desired, it deletes excess pods. This reconciliation loop runs constantly — it's not triggered only on events, but also on a periodic re-sync to catch drift. The loop is what makes Kubernetes 'self-healing'.",
      code: `# Apply the ReplicaSet:
kubectl apply -f nginx-replicaset.yaml

# Verify 3 pods are running:
kubectl get pods -l app=nginx
# NAME                     READY   STATUS    RESTARTS   AGE
# nginx-replicaset-4k2p9   1/1     Running   0          1m
# nginx-replicaset-7x8wq   1/1     Running   0          1m
# nginx-replicaset-mf9tn   1/1     Running   0          1m

# Delete one pod manually — watch it get recreated:
kubectl delete pod nginx-replicaset-4k2p9

# ReplicaSet detects: actual=2, desired=3 -> creates a new pod
kubectl get pods -l app=nginx
# NAME                     READY   STATUS              AGE
# nginx-replicaset-7x8wq   1/1     Running             2m
# nginx-replicaset-mf9tn   1/1     Running             2m
# nginx-replicaset-q9r7s   0/1     ContainerCreating   3s  <- NEW`,
    },
    {
      step: 3,
      title: "Scaling a ReplicaSet",
      explanation:
        "You can scale a ReplicaSet imperatively with 'kubectl scale' or declaratively by editing the replicas field and re-applying. Scale up and the controller creates new pods; scale down and it terminates excess pods (choosing which to remove based on node health, pending state, and age). Scaling to 0 effectively stops all pods while preserving the ReplicaSet definition for later scale-up.",
      code: `# Imperative scale up to 5 replicas:
kubectl scale replicaset nginx-replicaset --replicas=5

# Verify:
kubectl get pods -l app=nginx
# 5 pods now running

# Declarative scale: edit the YAML and re-apply:
# Change replicas: 3 -> replicas: 5 in nginx-replicaset.yaml
kubectl apply -f nginx-replicaset.yaml

# Scale down to 2:
kubectl scale replicaset nginx-replicaset --replicas=2

# Scale to 0 (stops all pods, keeps the ReplicaSet):
kubectl scale replicaset nginx-replicaset --replicas=0

# Check ReplicaSet status:
kubectl get replicaset nginx-replicaset
# NAME               DESIRED   CURRENT   READY   AGE
# nginx-replicaset   5         5         5       10m`,
    },
    {
      step: 4,
      title: "Labels, Selectors, and Pod Ownership",
      explanation:
        "The relationship between a ReplicaSet and its pods is entirely through labels. The RS selector defines which pods it 'adopts'. If you create a standalone pod with labels matching an existing RS's selector, the RS will adopt it (and may immediately delete it if it would exceed replicas). Conversely, removing matching labels from a pod 'orphans' it from the RS — the RS will create a new replacement while the orphaned pod continues running unmanaged.",
      code: `# See which ReplicaSet owns a pod (ownerReferences):
kubectl get pod nginx-replicaset-7x8wq -o yaml | grep -A 10 ownerReferences
# ownerReferences:
# - apiVersion: apps/v1
#   blockOwnerDeletion: true
#   controller: true
#   kind: ReplicaSet
#   name: nginx-replicaset
#   uid: abc-123-...

# Orphan a pod by removing its label (RS will create a new replacement):
kubectl label pod nginx-replicaset-7x8wq app-      # Remove the 'app' label
# RS detects: actual=2, desired=3 -> creates nginx-replicaset-z7k2p
# The orphaned pod still runs as an unmanaged standalone pod

# Check: you now have the orphan + 3 RS-managed pods = 4 total
kubectl get pods -l app=nginx   # shows 3 RS pods
kubectl get pods                # shows 4 pods (3 RS + 1 orphan)`,
    },
    {
      step: 5,
      title: "ReplicaSet vs Direct Pod Management",
      explanation:
        "Never run critical workloads as standalone pods. If a node fails, standalone pods on that node are simply lost — no controller recreates them. A ReplicaSet guarantees that the desired number of replicas always exist across available nodes. However, ReplicaSets don't handle rolling updates gracefully — that's what Deployments add. Think of the hierarchy: Deployment -> ReplicaSet -> Pods, where each layer adds a specific capability.",
      code: `# ReplicaSet details including pod template hash:
kubectl describe replicaset nginx-replicaset

# Output shows:
# Name:         nginx-replicaset
# Namespace:    default
# Selector:     app=nginx,tier=frontend
# Labels:       app=nginx
# Replicas:     3 current / 3 desired
# Pods Status:  3 Running / 0 Waiting / 0 Succeeded / 0 Failed

# List all ReplicaSets:
kubectl get replicasets
# Note: when created by a Deployment, RS names include a pod-template-hash:
# NAME                          DESIRED   CURRENT   READY   AGE
# nginx-deployment-7d9f8b6c4    3         3         3       5m  <- owned by Deployment
# nginx-replicaset              3         3         3       10m <- standalone

# Delete a ReplicaSet (and all its pods):
kubectl delete replicaset nginx-replicaset

# Delete a ReplicaSet but keep its pods (orphan them):
kubectl delete replicaset nginx-replicaset --cascade=orphan`,
    },
  ],
  keyTakeaways: [
    "A ReplicaSet continuously reconciles actual pod count with desired — creating or deleting pods as needed.",
    "The selector field defines pod ownership through labels; the template must have matching labels.",
    "Self-healing is automatic: delete a pod, and the ReplicaSet creates a replacement within seconds.",
    "Use 'kubectl scale replicaset <name> --replicas=N' or edit the YAML and re-apply to change replica count.",
    "Pods with matching labels are adopted by the ReplicaSet regardless of how they were created.",
    "In practice, manage workloads through Deployments (not bare ReplicaSets) to get rolling updates and rollbacks.",
  ],
  practiceQuestions: [
    mcq(
      "rs-1",
      "You have a ReplicaSet with replicas: 3. You manually delete one of its pods. What happens?",
      [
        "The ReplicaSet stays at 2 replicas permanently",
        "The ReplicaSet controller detects actual < desired and immediately creates a new pod",
        "The ReplicaSet is automatically deleted since a pod was missing",
        "You must manually run kubectl scale to restore the third pod",
      ],
      1,
      "The ReplicaSet controller's reconciliation loop continuously compares desired to actual count. Seeing 2 < 3, it creates a new pod from the template within seconds. This is the core self-healing behavior."
    ),
    mcq(
      "rs-2",
      "A ReplicaSet has selector matchLabels: {app: web}. You manually create a pod with label app=web. What happens?",
      [
        "Nothing — the ReplicaSet only manages pods it created itself",
        "The ReplicaSet adopts the new pod. If this causes actual > desired, it will delete one pod (possibly the manually created one)",
        "The ReplicaSet rejects the manually created pod with an error",
        "The manually created pod overrides the ReplicaSet's pods",
      ],
      1,
      "ReplicaSet ownership is purely label-based. Any pod with matching labels is adopted. If adopting pushes actual > desired, the RS terminates a pod to maintain the count — it may well delete the one you just created."
    ),
    mcq(
      "rs-3",
      "What capability does a Deployment add over a bare ReplicaSet?",
      [
        "Deployments allow more than 10 replicas; ReplicaSets are limited to 10",
        "Deployments provide rolling updates and rollbacks by managing multiple ReplicaSets over time",
        "Deployments run on the control plane; ReplicaSets run on worker nodes",
        "Deployments support health checks; ReplicaSets do not",
      ],
      1,
      "A Deployment manages a series of ReplicaSets over time. During a rolling update, it creates a new RS with the new pod template and gradually scales it up while scaling down the old RS. Rollback simply reverses this process. Bare ReplicaSets have no update strategy."
    ),
    mcq(
      "rs-4",
      "Which command scales a ReplicaSet named 'backend-rs' to 6 replicas?",
      [
        "kubectl set replicas backend-rs 6",
        "kubectl scale replicaset backend-rs --replicas=6",
        "kubectl update replicaset backend-rs replicas=6",
        "kubectl patch rs backend-rs replicas 6",
      ],
      1,
      "'kubectl scale replicaset <name> --replicas=<count>' is the correct imperative scaling command. You can also edit the YAML and re-apply, or use 'kubectl edit replicaset backend-rs' to modify the replicas field interactively."
    ),
    coding(
      "rs-c1",
      "Write a ReplicaSet YAML manifest for a Redis cache deployment. Requirements: name 'redis-cache', namespace 'data-tier', 2 replicas, label selector app=redis AND tier=cache, container image redis:7.2-alpine, port 6379, memory request 128Mi and limit 256Mi, cpu request 100m and limit 200m.",
      `apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: ___
  namespace: ___
spec:
  replicas: ___
  selector:
    matchLabels:
      ___
  template:
    metadata:
      labels:
        ___
    spec:
      containers:
        - name: redis
          image: ___
          ports:
            ___
          resources:
            requests:
              ___
            limits:
              ___`,
      `apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: redis-cache
  namespace: data-tier
spec:
  replicas: 2
  selector:
    matchLabels:
      app: redis
      tier: cache
  template:
    metadata:
      labels:
        app: redis
        tier: cache
    spec:
      containers:
        - name: redis
          image: redis:7.2-alpine
          ports:
            - containerPort: 6379
          resources:
            requests:
              memory: "128Mi"
              cpu: "100m"
            limits:
              memory: "256Mi"
              cpu: "200m"`
    ),
  ],
};

const deployments = {
  id: "deployments",
  title: "Deployments",
  courseId: "kubernetes",
  section: "basics",
  prev: "replicasets",
  next: "namespaces",
  introduction:
    "A Deployment is the standard way to run stateless applications on Kubernetes. It wraps a ReplicaSet and adds two critical capabilities: rolling updates (updating pods to a new image version without downtime by gradually replacing old pods) and rollbacks (reverting to a previous version instantly if the new version has problems). Deployments are the most commonly used Kubernetes object for production workloads — if you're running a web server, API, or worker service, you almost certainly want a Deployment.",
  realWorldAnalogy: {
    title: "The Ship Fleet Commander",
    body:
      "A Deployment is like a fleet commander who manages a fleet of ships (pods) under a strict protocol. When ordered to upgrade the fleet from old cannons (v1 image) to new cannons (v2 image), the commander doesn't take all ships out of service at once. Instead, they upgrade one ship at a time — while the others stay on patrol. If the newly upgraded ship malfunctions, the commander has the original blueprints and can immediately revert all ships to the old cannons. The fleet is always at minimum capacity (maxUnavailable) and grows only to a maximum above target (maxSurge) during the transition.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating a Deployment",
      explanation:
        "A Deployment YAML looks almost identical to a ReplicaSet YAML — it adds a strategy field. The spec.template section is the pod template, and spec.selector selects pods using labels. The key addition is spec.strategy, which defaults to RollingUpdate with maxUnavailable: 25% and maxSurge: 25%. When you apply this, K8s creates a Deployment object, which in turn creates a ReplicaSet, which creates pods.",
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
  labels:
    app: web-app
spec:
  replicas: 4

  selector:
    matchLabels:
      app: web-app

  # Rolling update strategy:
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1   # At most 1 pod unavailable during update
      maxSurge: 1         # At most 1 extra pod above desired during update

  template:
    metadata:
      labels:
        app: web-app
        version: "1.0"
    spec:
      containers:
        - name: web-app
          image: mycompany/web-app:1.0.0
          ports:
            - containerPort: 8080
          resources:
            requests:
              memory: "128Mi"
              cpu: "250m"
            limits:
              memory: "256Mi"
              cpu: "500m"`,
    },
    {
      step: 2,
      title: "Rolling Updates",
      explanation:
        "When you update a Deployment (e.g., change the image tag), Kubernetes creates a new ReplicaSet with the updated pod template and performs a rolling update: it gradually scales up the new RS while scaling down the old RS, maintaining availability throughout. maxUnavailable controls how many pods can be unavailable below the desired count; maxSurge controls how many extra pods can run above the desired count. The update can be paused and resumed.",
      code: `# Method 1: Update image directly (imperative):
kubectl set image deployment/web-app web-app=mycompany/web-app:2.0.0

# Method 2: Edit the YAML and re-apply (declarative — preferred):
# Change image: mycompany/web-app:1.0.0 -> mycompany/web-app:2.0.0
kubectl apply -f web-app-deployment.yaml

# Watch the rolling update progress:
kubectl rollout status deployment/web-app
# Waiting for deployment "web-app" rollout to finish:
# 1 out of 4 new replicas have been updated...
# 2 out of 4 new replicas have been updated...
# 3 out of 4 new replicas have been updated...
# 4 out of 4 new replicas have been updated...
# deployment "web-app" successfully rolled out

# Watch pods being replaced:
kubectl get pods -l app=web-app -w

# Pause a rolling update (if you want to do a canary check):
kubectl rollout pause deployment/web-app

# Resume the paused rollout:
kubectl rollout resume deployment/web-app`,
    },
    {
      step: 3,
      title: "Rollback",
      explanation:
        "If a deployment introduces a bug, you can instantly rollback. Kubernetes keeps a history of previous ReplicaSets (controlled by revisionHistoryLimit, default 10). 'kubectl rollout undo' rolls back to the immediately previous revision. You can also roll back to a specific revision number from the history. The rollback triggers the same rolling update mechanism in reverse — new pods with the old template, old pods terminated.",
      code: `# Check rollout history:
kubectl rollout history deployment/web-app
# REVISION  CHANGE-CAUSE
# 1         kubectl apply --filename=web-app-deployment.yaml
# 2         kubectl set image deployment/web-app web-app=mycompany/web-app:2.0.0
# 3         kubectl set image deployment/web-app web-app=mycompany/web-app:3.0.0

# View details of a specific revision:
kubectl rollout history deployment/web-app --revision=2

# Rollback to the immediately previous revision:
kubectl rollout undo deployment/web-app

# Rollback to a specific revision:
kubectl rollout undo deployment/web-app --to-revision=1

# Add a change-cause annotation (makes history readable):
kubectl annotate deployment/web-app \
  kubernetes.io/change-cause="Update to v2.0.0: adds payment module"

# Verify rollback worked:
kubectl rollout status deployment/web-app
kubectl get pods -l app=web-app  # should show old image running`,
    },
    {
      step: 4,
      title: "Deployment Strategies",
      explanation:
        "Kubernetes supports two built-in strategies. RollingUpdate (default) gradually replaces old pods — zero-downtime but briefly runs two versions. Recreate terminates ALL old pods before creating new ones — causes downtime but ensures only one version runs at a time (useful if two versions cannot coexist). For more advanced patterns (canary, blue-green), use multiple Deployments with a Service switching between them, or tools like Argo Rollouts.",
      code: `# RollingUpdate strategy (zero-downtime, two versions briefly coexist):
spec:
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 25%  # default: up to 25% pods unavailable
      maxSurge: 25%        # default: up to 25% extra pods above desired

---
# Recreate strategy (downtime, but never two versions at once):
spec:
  strategy:
    type: Recreate
    # No rollingUpdate config needed

---
# Blue-Green deployment pattern (manual, using two deployments + one service):
# Step 1: Deploy v2 as separate "green" deployment
kubectl apply -f web-app-green-deployment.yaml   # version: "2.0"

# Step 2: Verify green is healthy
kubectl get pods -l app=web-app,version=2.0

# Step 3: Switch service selector from blue to green
kubectl patch service web-app-service \
  -p '{"spec":{"selector":{"version":"2.0"}}}'

# Step 4: Old "blue" deployment still running but receiving no traffic
# Delete it when satisfied with green:
kubectl delete deployment web-app-blue`,
    },
    {
      step: 5,
      title: "Deployment Status and Troubleshooting",
      explanation:
        "A Deployment can be in one of three states: Complete (all replicas updated and available), Progressing (rolling update in progress), or Failed (timed out waiting for progress, usually because new pods are crash-looping or can't be scheduled). 'kubectl rollout status' exits with code 0 on success and non-zero on failure — making it suitable for CI/CD pipelines. Set spec.progressDeadlineSeconds to control how long K8s waits before marking a rollout as failed.",
      code: `# Check deployment status summary:
kubectl get deployment web-app
# NAME      READY   UP-TO-DATE   AVAILABLE   AGE
# web-app   4/4     4            4           20m
# READY:       currently_ready/desired
# UP-TO-DATE:  pods running the latest template
# AVAILABLE:   pods passing readiness probes

# Describe deployment for events and conditions:
kubectl describe deployment web-app

# Key conditions in describe output:
# Available: True    -> MinimumReplicasAvailable
# Progressing: True  -> NewReplicaSetAvailable (complete)
#              False -> ProgressDeadlineExceeded (FAILED)

# Use in CI/CD: wait for rollout, fail pipeline if it doesn't succeed:
kubectl apply -f deployment.yaml
kubectl rollout status deployment/web-app --timeout=300s
# exits 0 on success, 1 on timeout/failure

# If rollout is stuck, check new pods:
kubectl get pods -l app=web-app
kubectl describe pod <new-pod-name>
kubectl logs <new-pod-name>`,
    },
  ],
  keyTakeaways: [
    "Deployments manage ReplicaSets and add rolling updates and rollbacks — always use them instead of bare ReplicaSets for stateless workloads.",
    "Rolling updates gradually replace old pods with new ones using maxUnavailable and maxSurge to control the pace.",
    "kubectl rollout undo rolls back to the previous version instantly by scaling up the previous ReplicaSet.",
    "kubectl rollout history shows past revisions; always annotate with kubernetes.io/change-cause for a useful audit trail.",
    "RollingUpdate (default) keeps the app running during updates; Recreate causes downtime but ensures version purity.",
    "Use 'kubectl rollout status --timeout' in CI/CD pipelines to gate deployments on successful rollout.",
  ],
  practiceQuestions: [
    mcq(
      "dep-1",
      "What does 'kubectl rollout undo deployment/my-app' do?",
      [
        "Deletes the deployment and recreates it from scratch",
        "Scales the deployment to 0 replicas",
        "Rolls back to the previous ReplicaSet revision, replacing current pods with the previous template",
        "Pauses the ongoing rolling update",
      ],
      2,
      "'rollout undo' scales up the previous ReplicaSet and scales down the current one — the same rolling update mechanism in reverse. The deployment history is preserved; undo creates a new 'current' revision pointing to the old template."
    ),
    mcq(
      "dep-2",
      "A Deployment has replicas: 6, maxUnavailable: 2, maxSurge: 2. During a rolling update, what are the minimum and maximum pod counts at any point?",
      [
        "Minimum 6, maximum 8",
        "Minimum 4, maximum 8",
        "Minimum 3, maximum 6",
        "Minimum 4, maximum 6",
      ],
      1,
      "maxUnavailable: 2 means at most 2 pods can be unavailable -> minimum = 6 - 2 = 4 running pods. maxSurge: 2 means at most 2 extra pods above desired -> maximum = 6 + 2 = 8 pods total. So range is [4, 8]."
    ),
    mcq(
      "dep-3",
      "Which strategy should you use if your application cannot run two versions simultaneously (e.g., incompatible DB schema changes)?",
      [
        "RollingUpdate with maxUnavailable: 100%",
        "Recreate — it terminates all old pods before starting new ones",
        "RollingUpdate with maxSurge: 0",
        "There is no way to handle this in Kubernetes",
      ],
      1,
      "Recreate strategy terminates all current pods first, then creates all new pods. This causes a brief downtime window but guarantees only one version runs at a time. It is appropriate when the old and new versions are incompatible."
    ),
    mcq(
      "dep-4",
      "What is the purpose of spec.progressDeadlineSeconds in a Deployment?",
      [
        "How long the deployment waits before starting a rolling update",
        "The maximum number of seconds for a pod to start before being killed",
        "How long Kubernetes waits for a rollout to make progress before marking it as failed",
        "How long to wait between updating each pod during a rolling update",
      ],
      2,
      "progressDeadlineSeconds (default 600) is how long K8s waits for the rollout to make forward progress before setting the Progressing condition to False (ProgressDeadlineExceeded). This signals a failed deployment in CI/CD pipelines."
    ),
    coding(
      "dep-c1",
      "Write a complete Deployment YAML for a Node.js API with: name 'node-api', namespace 'backend', 3 replicas, image 'myorg/node-api:3.1.0', containerPort 3000, rolling update with maxUnavailable 1 and maxSurge 1, readiness probe on /health port 3000 with initialDelaySeconds 10, memory request 128Mi / limit 256Mi, cpu request 200m / limit 400m.",
      `apiVersion: apps/v1
kind: Deployment
metadata:
  name: ___
  namespace: ___
spec:
  replicas: ___
  selector:
    matchLabels:
      app: node-api
  strategy:
    ___
  template:
    metadata:
      labels:
        app: node-api
    spec:
      containers:
        - name: node-api
          image: ___
          ports:
            ___
          readinessProbe:
            ___
          resources:
            ___`,
      `apiVersion: apps/v1
kind: Deployment
metadata:
  name: node-api
  namespace: backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: node-api
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
  template:
    metadata:
      labels:
        app: node-api
    spec:
      containers:
        - name: node-api
          image: myorg/node-api:3.1.0
          ports:
            - containerPort: 3000
          readinessProbe:
            httpGet:
              path: /health
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 10
            failureThreshold: 3
          resources:
            requests:
              memory: "128Mi"
              cpu: "200m"
            limits:
              memory: "256Mi"
              cpu: "400m"`
    ),
  ],
};

const namespaces = {
  id: "namespaces",
  title: "Namespaces",
  courseId: "kubernetes",
  section: "basics",
  prev: "deployments",
  next: null,
  introduction:
    "Namespaces provide a mechanism for logically partitioning a single Kubernetes cluster into multiple virtual clusters. They are used to isolate resources, apply different access controls (RBAC), set resource quotas, and organize workloads by team, environment, or application. Every Kubernetes resource either belongs to a namespace (namespaced resources like Pods, Deployments, Services) or is cluster-scoped (like Nodes, PersistentVolumes, ClusterRoles). Learning to work with namespaces is essential for any multi-team or multi-environment cluster.",
  realWorldAnalogy: {
    title: "Office Building Floors",
    body:
      "A Kubernetes cluster is like an office building. Namespaces are the individual floors. Each floor (namespace) has its own tenants (pods, deployments), its own mail room (services with DNS names scoped to the floor), and its own budget limits (resource quotas). Employees on floor 3 (team-alpha namespace) can't accidentally interfere with employees on floor 7 (team-beta namespace). Security cards (RBAC) can grant specific individuals access to one floor, multiple floors, or the whole building. The building's infrastructure like elevators and HVAC (cluster-scoped resources like nodes) is shared by all floors.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Default Namespaces",
      explanation:
        "Kubernetes ships with four built-in namespaces. 'default' is where resources go when no namespace is specified — fine for learning but avoid it in production. 'kube-system' holds system components like CoreDNS, kube-proxy, and the metrics server. 'kube-public' is readable by all users and is used for cluster info. 'kube-node-lease' holds heartbeat objects for node health tracking. You should never deploy your applications into kube-system.",
      code: `# List all namespaces in the cluster:
kubectl get namespaces
# NAME              STATUS   AGE
# default           Active   5d
# kube-node-lease   Active   5d
# kube-public       Active   5d
# kube-system       Active   5d

# Get pods in the kube-system namespace (system components):
kubectl get pods -n kube-system

# Get pods in the default namespace (where most things go by default):
kubectl get pods -n default
# or just:
kubectl get pods

# Get pods across ALL namespaces:
kubectl get pods --all-namespaces
# or shorthand:
kubectl get pods -A`,
    },
    {
      step: 2,
      title: "Creating and Using Custom Namespaces",
      explanation:
        "Create namespaces to isolate environments (dev, staging, production) or teams (team-alpha, team-beta). Use the -n flag with kubectl to target a specific namespace. Set a default namespace for your current kubectl context so you don't have to type -n on every command. Namespace names must be DNS-label compatible (lowercase letters, numbers, hyphens only).",
      code: `# Create a namespace imperatively:
kubectl create namespace development
kubectl create namespace staging
kubectl create namespace production

# Create via YAML (recommended for GitOps):
apiVersion: v1
kind: Namespace
metadata:
  name: production
  labels:
    environment: production
    team: platform

---
# Apply the namespace YAML:
# kubectl apply -f namespace.yaml

# Deploy a pod into a specific namespace:
kubectl apply -f deployment.yaml -n production

# Or specify namespace inside the YAML (preferred):
# metadata:
#   name: web-app
#   namespace: production

# Set your current context's default namespace:
kubectl config set-context --current --namespace=production

# Verify your current namespace:
kubectl config view --minify | grep namespace`,
    },
    {
      step: 3,
      title: "Resource Quotas",
      explanation:
        "ResourceQuota objects set hard limits on total resource consumption within a namespace. You can cap CPU, memory, and the number of objects (pods, services, configmaps). When a quota is exceeded, new pod creation fails with a quota exceeded error. This prevents a runaway application or a misconfigured deployment from consuming all cluster resources and starving other teams.",
      code: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: production-quota
  namespace: production
spec:
  hard:
    # Compute resource limits across all pods in namespace:
    requests.cpu: "10"         # Total CPU requests <= 10 cores
    requests.memory: 20Gi      # Total memory requests <= 20 GiB
    limits.cpu: "20"           # Total CPU limits <= 20 cores
    limits.memory: 40Gi        # Total memory limits <= 40 GiB

    # Object count limits:
    pods: "50"                 # Max 50 pods
    services: "20"             # Max 20 services
    secrets: "30"              # Max 30 secrets
    configmaps: "30"           # Max 30 configmaps
    persistentvolumeclaims: "10"

# Apply it:
# kubectl apply -f resource-quota.yaml

# Check quota usage in a namespace:
kubectl describe resourcequota production-quota -n production
# Resource           Used   Hard
# limits.cpu         4      20
# limits.memory      8Gi    40Gi
# pods               12     50`,
    },
    {
      step: 4,
      title: "LimitRange — Per-Pod Defaults",
      explanation:
        "While ResourceQuota sets total namespace limits, LimitRange sets default and maximum resource values per individual container. If a pod doesn't specify resources, LimitRange's defaultRequest and default are applied automatically. This is crucial when ResourceQuota is active — without LimitRange, pods without explicit resource specs would fail the quota admission check because their requests are 0 (not limited) yet quota requires all pods to declare resources.",
      code: `apiVersion: v1
kind: LimitRange
metadata:
  name: production-limits
  namespace: production
spec:
  limits:
    - type: Container
      default:            # Applied if container sets no limits
        memory: 512Mi
        cpu: "500m"
      defaultRequest:     # Applied if container sets no requests
        memory: 256Mi
        cpu: "250m"
      max:                # Container cannot exceed these:
        memory: 2Gi
        cpu: "2"
      min:                # Container must request at least:
        memory: 64Mi
        cpu: "50m"

    - type: Pod
      max:                # Total across all containers in a pod:
        memory: 4Gi
        cpu: "4"

# Apply:
# kubectl apply -f limit-range.yaml

# Check LimitRange in a namespace:
kubectl describe limitrange production-limits -n production`,
    },
    {
      step: 5,
      title: "Cross-Namespace Communication",
      explanation:
        "Services have DNS names scoped to their namespace: a Service 'payments' in namespace 'billing' resolves as 'payments.billing.svc.cluster.local'. Within the same namespace, you can use just the service name. To call a service in a different namespace, use the fully qualified name 'servicename.namespace.svc.cluster.local'. This is how microservices in different namespaces communicate without exposing external IPs.",
      code: `# DNS naming convention for Services:
# <service-name>.<namespace>.svc.cluster.local

# Examples:
# Within namespace 'frontend' accessing its own services:
http://auth-service:8080/validate

# 'frontend' namespace accessing 'payments' service in 'billing' namespace:
http://payments.billing.svc.cluster.local:8080/charge

# 'analytics' namespace accessing 'user-service' in 'backend' namespace:
http://user-service.backend.svc.cluster.local:3000/users

# Test DNS resolution from inside a pod:
kubectl run dns-debug \
  --image=busybox:1.36 \
  --rm -it \
  --restart=Never \
  -n frontend \
  -- nslookup payments.billing.svc.cluster.local

# List all services with their namespaces:
kubectl get services -A
# NAMESPACE   NAME          TYPE        CLUSTER-IP     PORT(S)
# billing     payments      ClusterIP   10.96.45.12    8080/TCP
# backend     user-service  ClusterIP   10.96.78.34    3000/TCP
# frontend    auth-service  ClusterIP   10.96.12.56    8080/TCP`,
    },
  ],
  keyTakeaways: [
    "Namespaces partition a cluster into logical virtual clusters — use them to isolate environments and teams.",
    "The four built-in namespaces are default, kube-system, kube-public, and kube-node-lease.",
    "Always specify namespace in resource YAML metadata, not just via -n flag, for reliable GitOps workflows.",
    "ResourceQuota limits total CPU, memory, and object counts in a namespace; LimitRange sets per-container defaults and maximums.",
    "Services resolve as <name>.<namespace>.svc.cluster.local — use this FQDN for cross-namespace communication.",
    "Nodes, PersistentVolumes, and ClusterRoles are cluster-scoped and exist outside any namespace.",
  ],
  practiceQuestions: [
    mcq(
      "ns-1",
      "What is the DNS name to access a Service named 'order-service' in namespace 'commerce' from another namespace?",
      [
        "order-service.cluster.local",
        "order-service.commerce",
        "order-service.commerce.svc.cluster.local",
        "commerce/order-service.svc",
      ],
      2,
      "Kubernetes DNS for Services follows the pattern <service>.<namespace>.svc.cluster.local. Within the same namespace, just <service> works. Cross-namespace requires the full FQDN or at minimum <service>.<namespace>."
    ),
    mcq(
      "ns-2",
      "You apply a ResourceQuota to the 'dev' namespace with pods: '10'. The namespace currently has 9 pods. What happens when you try to create 2 more pods?",
      [
        "Both pods are created; quota is a soft warning only",
        "Both pods are created since quota was not exceeded when the request was made",
        "The first pod is created successfully; the second is rejected with a quota exceeded error",
        "Neither pod is created; K8s won't create any pods once you're within 1 of the limit",
      ],
      2,
      "ResourceQuota is enforced by the admission controller at creation time. The first pod creation brings the count to 10 (at quota). The second pod creation would exceed the quota and is rejected. Pod creation fails with a 'exceeded quota' error message."
    ),
    mcq(
      "ns-3",
      "Which of these resources is cluster-scoped (NOT namespaced)?",
      [
        "Pod",
        "ConfigMap",
        "Node",
        "Service",
      ],
      2,
      "Nodes are cluster-scoped — they represent physical/virtual machines in the cluster and exist outside any namespace. Pods, ConfigMaps, and Services are all namespaced resources."
    ),
    mcq(
      "ns-4",
      "What is the purpose of a LimitRange in a namespace that also has a ResourceQuota?",
      [
        "LimitRange replaces ResourceQuota when quotas are too restrictive",
        "LimitRange applies default resource requests/limits to containers that don't specify them, preventing quota admission failures",
        "LimitRange sets the quota on the entire namespace, while ResourceQuota sets it per pod",
        "LimitRange is only used for storage quotas; ResourceQuota handles CPU and memory",
      ],
      1,
      "When a ResourceQuota requires all pods to have resource requests/limits, pods without explicit resources fail admission. LimitRange automatically injects defaults so all containers satisfy the quota requirement without needing every developer to explicitly set resources."
    ),
    coding(
      "ns-c1",
      "Write the commands and YAML to set up a 'staging' namespace with: (1) create the namespace via YAML with label environment=staging, (2) a ResourceQuota limiting to 5 CPU cores total requests, 10Gi memory requests, and max 20 pods, (3) a LimitRange that gives containers a default request of 100m CPU and 128Mi memory.",
      `# 1. Namespace YAML
apiVersion: v1
kind: Namespace
metadata:
  name: ___
  labels:
    ___

---
# 2. ResourceQuota YAML
apiVersion: v1
kind: ResourceQuota
metadata:
  name: staging-quota
  namespace: ___
spec:
  hard:
    ___

---
# 3. LimitRange YAML
apiVersion: v1
kind: LimitRange
metadata:
  name: staging-limits
  namespace: ___
spec:
  limits:
    - type: Container
      ___`,
      `# 1. Namespace YAML
apiVersion: v1
kind: Namespace
metadata:
  name: staging
  labels:
    environment: staging

---
# 2. ResourceQuota YAML
apiVersion: v1
kind: ResourceQuota
metadata:
  name: staging-quota
  namespace: staging
spec:
  hard:
    requests.cpu: "5"
    requests.memory: 10Gi
    pods: "20"

---
# 3. LimitRange YAML
apiVersion: v1
kind: LimitRange
metadata:
  name: staging-limits
  namespace: staging
spec:
  limits:
    - type: Container
      defaultRequest:
        cpu: "100m"
        memory: "128Mi"
      default:
        cpu: "200m"
        memory: "256Mi"`
    ),
  ],
};

const K8S_BASICS_REGISTRY = {
  "kubernetes::basics::intro-kubernetes": introKubernetes,
  "kubernetes::basics::container-fundamentals": containerFundamentals,
  "kubernetes::basics::k8s-architecture": k8sArchitecture,
  "kubernetes::basics::k8s-setup": k8sSetup,
  "kubernetes::basics::kubectl-commands": kubectlCommands,
  "kubernetes::basics::pods": pods,
  "kubernetes::basics::replicasets": replicaSets,
  "kubernetes::basics::deployments": deployments,
  "kubernetes::basics::namespaces": namespaces,
};

export function getK8sBasicsContent(courseId, section, topicId) {
  return K8S_BASICS_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
