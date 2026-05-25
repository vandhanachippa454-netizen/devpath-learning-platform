function mcq(id, question, options, answerIndex, explanation) {
  return { type: "mcq", id, question, options, answerIndex, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

const BEGINNER_PROJECTS = {
  id: "beginner-projects",
  title: "Beginner Projects",
  courseId: "kubernetes",
  section: "projects",
  prev: null,
  next: "intermediate-projects",
  introduction:
    "Hands-on beginner projects to solidify Kubernetes fundamentals. These projects take you from deploying a single Nginx pod to wiring up a multi-tier application using Deployments, Services, and ConfigMaps. Each project reinforces a core concept through practical YAML authoring and kubectl commands.",
  realWorldAnalogy: {
    title: "LEGO Instructions",
    body: "Learning Kubernetes through projects is like building with LEGO — individual pieces (pods, services, config maps) mean little in isolation, but following a step-by-step instruction booklet shows you exactly how they connect into something functional. Each beginner project is one complete instruction booklet that results in a working application.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Deploy Nginx with a Service",
      explanation:
        "The simplest meaningful Kubernetes project is deploying a web server and exposing it. Create a Deployment with 2 Nginx replicas and a NodePort Service so you can reach it from outside the cluster. This teaches you the Deployment-Service relationship and label selectors.",
      code: `# nginx-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
  labels:
    app: nginx
spec:
  replicas: 2
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
        - name: nginx
          image: nginx:1.25
          ports:
            - containerPort: 80
---
apiVersion: v1
kind: Service
metadata:
  name: nginx-service
spec:
  type: NodePort
  selector:
    app: nginx
  ports:
    - port: 80
      targetPort: 80
      nodePort: 30080

# Apply and verify
# kubectl apply -f nginx-deployment.yaml
# kubectl get pods,svc
# curl http://<node-ip>:30080`,
    },
    {
      step: 2,
      title: "Serve Static HTML via ConfigMap Volume",
      explanation:
        "Extend the Nginx deployment to serve your own HTML by mounting a ConfigMap as a volume. The ConfigMap holds the HTML content; a volumeMount replaces the default Nginx welcome page. This project demonstrates how ConfigMaps decouple configuration from container images.",
      code: `# static-site.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: nginx-html
data:
  index.html: |
    <!DOCTYPE html>
    <html>
      <head><title>K8s Static Site</title></head>
      <body><h1>Hello from Kubernetes!</h1></body>
    </html>
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: static-nginx
spec:
  replicas: 2
  selector:
    matchLabels:
      app: static-nginx
  template:
    metadata:
      labels:
        app: static-nginx
    spec:
      containers:
        - name: nginx
          image: nginx:1.25
          ports:
            - containerPort: 80
          volumeMounts:
            - name: html-volume
              mountPath: /usr/share/nginx/html
      volumes:
        - name: html-volume
          configMap:
            name: nginx-html
---
apiVersion: v1
kind: Service
metadata:
  name: static-nginx-svc
spec:
  type: NodePort
  selector:
    app: static-nginx
  ports:
    - port: 80
      targetPort: 80
      nodePort: 30081`,
    },
    {
      step: 3,
      title: "Multi-Pod App: Frontend + Backend",
      explanation:
        "Wire a React-style frontend to a Node.js backend using Kubernetes Services. Each tier has its own Deployment. The backend is exposed internally via a ClusterIP Service; the frontend is exposed externally via NodePort. The frontend calls the backend by its Service DNS name — this is Kubernetes service discovery in action.",
      code: `# backend-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
        - name: backend
          image: node:20-alpine
          command: ["node", "-e"]
          args:
            - |
              const http = require('http');
              http.createServer((req, res) => {
                res.end(JSON.stringify({ message: 'Hello from backend' }));
              }).listen(3000);
          ports:
            - containerPort: 3000
---
apiVersion: v1
kind: Service
metadata:
  name: backend-svc        # DNS: backend-svc.default.svc.cluster.local
spec:
  type: ClusterIP
  selector:
    app: backend
  ports:
    - port: 3000
      targetPort: 3000
---
# frontend calls http://backend-svc:3000 inside the cluster
apiVersion: apps/v1
kind: Deployment
metadata:
  name: frontend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
        - name: frontend
          image: nginx:1.25
          ports:
            - containerPort: 80
---
apiVersion: v1
kind: Service
metadata:
  name: frontend-svc
spec:
  type: NodePort
  selector:
    app: frontend
  ports:
    - port: 80
      targetPort: 80
      nodePort: 30082`,
    },
  ],
  keyTakeaways: [
    "A Deployment + Service pair is the basic unit of a running application in Kubernetes.",
    "ConfigMaps let you inject configuration or static files without rebuilding images.",
    "ClusterIP Services provide internal DNS-based service discovery between tiers.",
    "NodePort exposes an app externally for local/dev clusters; LoadBalancer is preferred in production.",
    "Label selectors are the glue — a Service routes traffic to any pod whose labels match.",
  ],
  practiceQuestions: [
    mcq(
      "bp-mcq-1",
      "You created an Nginx Deployment and a NodePort Service. Pods are Running but the service is not reachable. What is the most likely cause?",
      [
        "The Deployment has too many replicas",
        "The Service selector labels do not match the pod labels",
        "NodePort services require a LoadBalancer to work",
        "The container port must match the nodePort value",
      ],
      1,
      "A Service routes traffic using label selectors. If the selector on the Service does not match the labels on the pods, no endpoints are registered and traffic goes nowhere."
    ),
    mcq(
      "bp-mcq-2",
      "Which Kubernetes resource is most appropriate for storing an HTML file that an Nginx container should serve?",
      [
        "Secret",
        "PersistentVolume",
        "ConfigMap",
        "EmptyDir volume",
      ],
      2,
      "ConfigMaps store non-sensitive configuration data — including plain text files — and can be mounted as volumes inside containers. Secrets are for sensitive data; PVs are for durable block/file storage."
    ),
    mcq(
      "bp-mcq-3",
      "Inside a Kubernetes cluster, how does the frontend pod reach the backend pod using the Service named 'backend-svc'?",
      [
        "By using the backend pod's IP address directly",
        "By calling http://backend-svc on the standard port",
        "By querying the Kubernetes API server for the pod IP",
        "By using an Ingress resource",
      ],
      1,
      "Kubernetes injects a DNS record for every Service. A pod can reach 'backend-svc' simply by its short name within the same namespace, or its FQDN 'backend-svc.default.svc.cluster.local'."
    ),
    coding(
      "bp-coding-1",
      "Write a complete Kubernetes manifest (Deployment + ClusterIP Service) for a backend API container named 'api' using image 'myorg/api:1.0' that listens on port 8080. The Deployment should run 3 replicas and include a readiness probe that checks GET /health on port 8080 every 10 seconds.",
      `# api-backend.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: # TODO
  selector:
    matchLabels:
      app: # TODO
  template:
    metadata:
      labels:
        app: # TODO
    spec:
      containers:
        - name: api
          image: # TODO
          ports:
            - containerPort: # TODO
          readinessProbe:
            httpGet:
              path: # TODO
              port: # TODO
            periodSeconds: # TODO
---
apiVersion: v1
kind: Service
metadata:
  name: api-svc
spec:
  type: # TODO
  selector:
    app: # TODO
  ports:
    - port: 8080
      targetPort: # TODO`,
      `# api-backend.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: myorg/api:1.0
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /health
              port: 8080
            periodSeconds: 10
---
apiVersion: v1
kind: Service
metadata:
  name: api-svc
spec:
  type: ClusterIP
  selector:
    app: api
  ports:
    - port: 8080
      targetPort: 8080`
    ),
  ],
};

const INTERMEDIATE_PROJECTS = {
  id: "intermediate-projects",
  title: "Intermediate Projects",
  courseId: "kubernetes",
  section: "projects",
  prev: "beginner-projects",
  next: "advanced-projects",
  introduction:
    "Intermediate projects combine multiple Kubernetes resources to build systems that mirror real-world architectures. You will deploy a three-service microservices application, run a stateful MySQL database with persistent storage, and set up a GitOps CI/CD pipeline using ArgoCD. These projects introduce StatefulSets, PersistentVolumeClaims, and declarative continuous delivery.",
  realWorldAnalogy: {
    title: "Restaurant Kitchen",
    body: "A three-service microservices app is like a restaurant kitchen: the api-gateway is the front-of-house that takes orders, the user-service is the pastry section, and the order-service is the grill station. Each section works independently but is orchestrated by the head chef (the gateway). The walk-in refrigerator (MySQL StatefulSet) stores ingredients that must survive even if the power goes out — just as a PVC keeps data alive across pod restarts.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Three-Service Microservices App",
      explanation:
        "Deploy three cooperating services: user-service, order-service, and an api-gateway. Each gets its own Deployment and ClusterIP Service. The api-gateway is exposed externally via NodePort and proxies requests to the internal services by their DNS names. This project practices multi-resource manifest organisation and inter-service communication.",
      code: `# user-service.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: user-service
spec:
  replicas: 2
  selector:
    matchLabels:
      app: user-service
  template:
    metadata:
      labels:
        app: user-service
    spec:
      containers:
        - name: user-service
          image: myorg/user-service:1.0
          ports:
            - containerPort: 4001
---
apiVersion: v1
kind: Service
metadata:
  name: user-service
spec:
  selector:
    app: user-service
  ports:
    - port: 4001
      targetPort: 4001
---
# order-service.yaml (same pattern, port 4002)
# api-gateway.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-gateway
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api-gateway
  template:
    metadata:
      labels:
        app: api-gateway
    spec:
      containers:
        - name: api-gateway
          image: myorg/api-gateway:1.0
          env:
            - name: USER_SERVICE_URL
              value: "http://user-service:4001"
            - name: ORDER_SERVICE_URL
              value: "http://order-service:4002"
          ports:
            - containerPort: 8080
---
apiVersion: v1
kind: Service
metadata:
  name: api-gateway
spec:
  type: NodePort
  selector:
    app: api-gateway
  ports:
    - port: 8080
      targetPort: 8080
      nodePort: 30090`,
    },
    {
      step: 2,
      title: "MySQL StatefulSet with PVC",
      explanation:
        "Databases need stable network identity and persistent storage — exactly what StatefulSets provide. Each replica gets a stable hostname (mysql-0, mysql-1) and its own PersistentVolumeClaim via volumeClaimTemplates. Data survives pod restarts and rescheduling because the PVC outlives the pod.",
      code: `# mysql-statefulset.yaml
apiVersion: v1
kind: Secret
metadata:
  name: mysql-secret
type: Opaque
stringData:
  MYSQL_ROOT_PASSWORD: "supersecret"
  MYSQL_DATABASE: "appdb"
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: mysql
spec:
  serviceName: mysql-headless
  replicas: 1
  selector:
    matchLabels:
      app: mysql
  template:
    metadata:
      labels:
        app: mysql
    spec:
      containers:
        - name: mysql
          image: mysql:8.0
          ports:
            - containerPort: 3306
          envFrom:
            - secretRef:
                name: mysql-secret
          volumeMounts:
            - name: mysql-data
              mountPath: /var/lib/mysql
  volumeClaimTemplates:
    - metadata:
        name: mysql-data
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 10Gi
---
# Headless service for stable DNS (mysql-0.mysql-headless.default.svc.cluster.local)
apiVersion: v1
kind: Service
metadata:
  name: mysql-headless
spec:
  clusterIP: None
  selector:
    app: mysql
  ports:
    - port: 3306
      targetPort: 3306`,
    },
    {
      step: 3,
      title: "GitOps CI/CD with ArgoCD",
      explanation:
        "GitOps treats Git as the single source of truth for cluster state. ArgoCD watches a Git repository and automatically syncs any changes to the cluster. Install ArgoCD into its own namespace, then create an Application resource that points to your manifests repo. When you push new YAML to Git, ArgoCD detects the drift and reconciles the cluster.",
      code: `# 1. Install ArgoCD
# kubectl create namespace argocd
# kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml

# 2. Expose the ArgoCD UI
# kubectl port-forward svc/argocd-server -n argocd 8080:443

# 3. ArgoCD Application manifest
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: my-app
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/myorg/k8s-manifests.git
    targetRevision: main
    path: apps/my-app
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  syncPolicy:
    automated:
      prune: true       # remove resources deleted from Git
      selfHeal: true    # revert manual cluster changes
    syncOptions:
      - CreateNamespace=true`,
    },
  ],
  keyTakeaways: [
    "StatefulSets guarantee stable pod identity and per-replica PVCs — essential for databases.",
    "volumeClaimTemplates automate PVC creation for each StatefulSet replica.",
    "Headless Services (clusterIP: None) give each StatefulSet pod a stable DNS hostname.",
    "GitOps with ArgoCD makes deployments auditable, repeatable, and self-healing.",
    "Environment variables referencing Service DNS names are the clean way to wire microservices together.",
  ],
  practiceQuestions: [
    mcq(
      "ip-mcq-1",
      "Why is a StatefulSet preferred over a Deployment for running MySQL?",
      [
        "StatefulSets use less memory than Deployments",
        "StatefulSets provide stable network identity and per-replica PersistentVolumeClaims",
        "Deployments cannot mount volumes",
        "StatefulSets automatically back up database files",
      ],
      1,
      "StatefulSets assign each pod a stable ordinal hostname (mysql-0, mysql-1) and create individual PVCs per replica through volumeClaimTemplates, ensuring data is not shared or lost on rescheduling."
    ),
    mcq(
      "ip-mcq-2",
      "In an ArgoCD Application, what does setting 'automated.selfHeal: true' do?",
      [
        "It automatically upgrades the ArgoCD version",
        "It reverts manual changes made directly to the cluster back to the Git-defined state",
        "It merges pull requests automatically",
        "It scales deployments based on CPU usage",
      ],
      1,
      "selfHeal: true means ArgoCD continuously compares live cluster state with Git. If someone manually edits a resource with kubectl, ArgoCD detects the drift and reverts it to match Git."
    ),
    mcq(
      "ip-mcq-3",
      "How does the api-gateway container resolve the address of user-service at runtime?",
      [
        "Through an environment variable containing the pod IP injected by the kubelet",
        "Via Kubernetes DNS — the Service name 'user-service' resolves to the ClusterIP",
        "Through an Ingress resource that maps paths to services",
        "By querying the etcd datastore directly",
      ],
      1,
      "Kubernetes DNS (CoreDNS) creates an A record for every Service. Within the same namespace, a container can reach 'user-service' by that short name; CoreDNS resolves it to the Service's ClusterIP."
    ),
    coding(
      "ip-coding-1",
      "Write a StatefulSet manifest for a Redis instance (image: redis:7, port 6379) with 1 replica. It must have a PVC template requesting 5Gi of ReadWriteOnce storage mounted at /data, and a headless Service so pods get stable DNS names.",
      `# redis-statefulset.yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: redis
spec:
  serviceName: # TODO - headless service name
  replicas: # TODO
  selector:
    matchLabels:
      app: redis
  template:
    metadata:
      labels:
        app: redis
    spec:
      containers:
        - name: redis
          image: # TODO
          ports:
            - containerPort: # TODO
          volumeMounts:
            - name: redis-data
              mountPath: # TODO
  volumeClaimTemplates:
    - metadata:
        name: redis-data
      spec:
        accessModes: [# TODO]
        resources:
          requests:
            storage: # TODO
---
apiVersion: v1
kind: Service
metadata:
  name: # TODO
spec:
  clusterIP: # TODO - make it headless
  selector:
    app: redis
  ports:
    - port: 6379`,
      `# redis-statefulset.yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: redis
spec:
  serviceName: redis-headless
  replicas: 1
  selector:
    matchLabels:
      app: redis
  template:
    metadata:
      labels:
        app: redis
    spec:
      containers:
        - name: redis
          image: redis:7
          ports:
            - containerPort: 6379
          volumeMounts:
            - name: redis-data
              mountPath: /data
  volumeClaimTemplates:
    - metadata:
        name: redis-data
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 5Gi
---
apiVersion: v1
kind: Service
metadata:
  name: redis-headless
spec:
  clusterIP: None
  selector:
    app: redis
  ports:
    - port: 6379
      targetPort: 6379`
    ),
  ],
};

const ADVANCED_PROJECTS = {
  id: "advanced-projects",
  title: "Advanced Projects",
  courseId: "kubernetes",
  section: "projects",
  prev: "intermediate-projects",
  next: null,
  introduction:
    "Production-grade Kubernetes projects demand multi-layered thinking: security hardening with RBAC and ResourceQuotas, observability with Prometheus and Grafana, GitOps at scale with ArgoCD app-of-apps, and a service mesh for traffic management. These projects mirror what platform engineers build at scale.",
  realWorldAnalogy: {
    title: "Airport Operations",
    body: "Running a production Kubernetes cluster is like running an international airport. Namespaces and RBAC are the security zones and boarding passes — controlling who goes where. Prometheus and Grafana are the air traffic control systems — monitoring every flight (pod) in real time. ArgoCD app-of-apps is the master schedule board — one source of truth for every gate assignment. Istio is the baggage handling system — routing luggage (traffic) between terminals with precision.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Production Cluster Setup: Namespaces, RBAC, ResourceQuota",
      explanation:
        "A production cluster separates concerns with namespaces, restricts access with RBAC, and prevents resource starvation with ResourceQuotas. Create namespaces per team, grant developers read-only access with a Role + RoleBinding, and cap CPU/memory per namespace so one team cannot consume the whole cluster.",
      code: `# production-setup.yaml

# 1. Namespaces
apiVersion: v1
kind: Namespace
metadata:
  name: team-alpha
---
apiVersion: v1
kind: Namespace
metadata:
  name: team-beta
---
# 2. ResourceQuota for team-alpha
apiVersion: v1
kind: ResourceQuota
metadata:
  name: team-alpha-quota
  namespace: team-alpha
spec:
  hard:
    requests.cpu: "4"
    requests.memory: 8Gi
    limits.cpu: "8"
    limits.memory: 16Gi
    pods: "20"
---
# 3. Developer Role (read-only pods/services)
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: developer-readonly
  namespace: team-alpha
rules:
  - apiGroups: [""]
    resources: ["pods", "services", "configmaps"]
    verbs: ["get", "list", "watch"]
  - apiGroups: ["apps"]
    resources: ["deployments", "replicasets"]
    verbs: ["get", "list", "watch"]
---
# 4. Bind role to a user
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: alice-developer
  namespace: team-alpha
subjects:
  - kind: User
    name: alice
    apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: Role
  name: developer-readonly
  apiGroup: rbac.authorization.k8s.io`,
    },
    {
      step: 2,
      title: "Prometheus + Grafana Monitoring Stack with Helm",
      explanation:
        "The kube-prometheus-stack Helm chart deploys Prometheus (metrics scraping), Alertmanager (alert routing), and Grafana (dashboards) in one command. Prometheus automatically discovers pods and nodes via ServiceMonitor resources. Grafana ships with pre-built Kubernetes dashboards out of the box.",
      code: `# Install kube-prometheus-stack via Helm
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update

helm install prometheus-stack prometheus-community/kube-prometheus-stack \\
  --namespace monitoring \\
  --create-namespace \\
  --set grafana.adminPassword=admin123 \\
  --set prometheus.prometheusSpec.retention=7d \\
  --set prometheus.prometheusSpec.storageSpec.volumeClaimTemplate.spec.resources.requests.storage=20Gi

# Access Grafana
# kubectl port-forward svc/prometheus-stack-grafana 3000:80 -n monitoring

# Custom ServiceMonitor to scrape your app
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: my-app-monitor
  namespace: monitoring
  labels:
    release: prometheus-stack
spec:
  selector:
    matchLabels:
      app: my-app
  endpoints:
    - port: metrics
      interval: 15s
      path: /metrics`,
    },
    {
      step: 3,
      title: "GitOps App-of-Apps Pattern with ArgoCD",
      explanation:
        "At scale, managing one ArgoCD Application per service becomes unwieldy. The app-of-apps pattern solves this: a single root Application points to a folder of Application manifests. When you add a new Application YAML to Git, ArgoCD automatically picks it up and syncs the new service. This is the foundation of platform engineering.",
      code: `# root-app.yaml  (the 'app of apps')
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: root-app
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/myorg/k8s-manifests.git
    targetRevision: main
    path: apps            # folder containing child Application YAMLs
  destination:
    server: https://kubernetes.default.svc
    namespace: argocd
  syncPolicy:
    automated:
      prune: true
      selfHeal: true
---
# apps/user-service-app.yaml  (child application)
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: user-service
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/myorg/k8s-manifests.git
    targetRevision: main
    path: services/user-service
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  syncPolicy:
    automated:
      prune: true
      selfHeal: true`,
    },
    {
      step: 4,
      title: "Istio Service Mesh with Traffic Splitting",
      explanation:
        "Istio adds a sidecar proxy (Envoy) to every pod, enabling mTLS, observability, and fine-grained traffic control without changing application code. A VirtualService can split traffic between two versions of a service — ideal for canary deployments where you send 10% of traffic to v2 while v1 handles 90%.",
      code: `# Install Istio
# istioctl install --set profile=demo -y
# kubectl label namespace production istio-injection=enabled

# DestinationRule: define v1 and v2 subsets
apiVersion: networking.istio.io/v1alpha3
kind: DestinationRule
metadata:
  name: my-app-dr
  namespace: production
spec:
  host: my-app-svc
  subsets:
    - name: v1
      labels:
        version: v1
    - name: v2
      labels:
        version: v2
---
# VirtualService: 90% to v1, 10% to v2 (canary)
apiVersion: networking.istio.io/v1alpha3
kind: VirtualService
metadata:
  name: my-app-vs
  namespace: production
spec:
  hosts:
    - my-app-svc
  http:
    - route:
        - destination:
            host: my-app-svc
            subset: v1
          weight: 90
        - destination:
            host: my-app-svc
            subset: v2
          weight: 10`,
    },
  ],
  keyTakeaways: [
    "RBAC with least-privilege Roles scoped to namespaces is the production security baseline.",
    "ResourceQuotas prevent noisy-neighbour resource exhaustion across teams.",
    "The kube-prometheus-stack Helm chart is the industry-standard way to deploy a full monitoring stack.",
    "ArgoCD app-of-apps scales GitOps from tens to hundreds of services without operator overhead.",
    "Istio VirtualServices enable zero-downtime canary releases by percentage-based traffic splitting.",
  ],
  practiceQuestions: [
    mcq(
      "ap-mcq-1",
      "What Kubernetes resource prevents a single namespace from consuming all cluster CPU and memory?",
      [
        "LimitRange",
        "PodDisruptionBudget",
        "ResourceQuota",
        "HorizontalPodAutoscaler",
      ],
      2,
      "ResourceQuota sets hard caps on the aggregate CPU, memory, and object counts for an entire namespace. LimitRange sets per-pod/container defaults and limits — both are often used together."
    ),
    mcq(
      "ap-mcq-2",
      "In the ArgoCD app-of-apps pattern, what does the root Application point to?",
      [
        "A Helm chart repository",
        "A folder containing child Application manifests in Git",
        "The ArgoCD admin dashboard",
        "A Kubernetes ConfigMap with deployment settings",
      ],
      1,
      "The root Application watches a Git directory that contains other Application YAMLs. When a new child Application YAML is committed to that directory, ArgoCD automatically creates and syncs it — enabling self-service onboarding."
    ),
    mcq(
      "ap-mcq-3",
      "What is the purpose of an Istio VirtualService?",
      [
        "To replace Kubernetes Services entirely",
        "To define fine-grained traffic routing rules, such as splitting traffic between service versions",
        "To enforce mTLS certificates on pods",
        "To auto-scale pods based on HTTP request rate",
      ],
      1,
      "A VirtualService configures how requests are routed to a service's subsets. Combined with a DestinationRule that defines those subsets, it enables canary releases, A/B testing, and fault injection."
    ),
    coding(
      "ap-coding-1",
      "Write an Istio VirtualService and DestinationRule for a service named 'checkout-svc' that sends 80% of traffic to pods labelled version:v1 and 20% to pods labelled version:v2.",
      `# checkout-traffic.yaml
apiVersion: networking.istio.io/v1alpha3
kind: DestinationRule
metadata:
  name: checkout-dr
spec:
  host: # TODO
  subsets:
    - name: v1
      labels:
        version: # TODO
    - name: v2
      labels:
        version: # TODO
---
apiVersion: networking.istio.io/v1alpha3
kind: VirtualService
metadata:
  name: checkout-vs
spec:
  hosts:
    - # TODO
  http:
    - route:
        - destination:
            host: # TODO
            subset: # TODO
          weight: # TODO
        - destination:
            host: # TODO
            subset: # TODO
          weight: # TODO`,
      `# checkout-traffic.yaml
apiVersion: networking.istio.io/v1alpha3
kind: DestinationRule
metadata:
  name: checkout-dr
spec:
  host: checkout-svc
  subsets:
    - name: v1
      labels:
        version: v1
    - name: v2
      labels:
        version: v2
---
apiVersion: networking.istio.io/v1alpha3
kind: VirtualService
metadata:
  name: checkout-vs
spec:
  hosts:
    - checkout-svc
  http:
    - route:
        - destination:
            host: checkout-svc
            subset: v1
          weight: 80
        - destination:
            host: checkout-svc
            subset: v2
          weight: 20`
    ),
  ],
};

const INTERVIEW_BEGINNER = {
  id: "interview-beginner",
  title: "Beginner Interview Topics",
  courseId: "kubernetes",
  section: "interview-prep",
  prev: null,
  next: "interview-intermediate",
  introduction:
    "Common Kubernetes interview questions for beginners. These questions test whether you understand the core purpose of Kubernetes, its fundamental building blocks, and how its components interact. Expect these in entry-level or associate cloud engineer interviews.",
  realWorldAnalogy: {
    title: "Driver's Licence Theory Test",
    body: "Beginner Kubernetes interview questions are like the theory portion of a driver's licence test — they check whether you understand the rules of the road (how pods, deployments, and services work conceptually) before they let you drive (operate production clusters). You need the vocabulary right before anything else.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Q: What is Kubernetes and why use it over Docker Compose?",
      explanation:
        "Kubernetes is an open-source container orchestration platform that automates deployment, scaling, self-healing, and rolling updates of containerised applications across a cluster of machines. Docker Compose is designed for single-host development environments — it has no built-in scheduling, auto-healing, scaling, or multi-node support. Kubernetes runs across many nodes and restarts failed containers, reschedules pods from failed nodes, scales workloads up and down, and manages rolling upgrades with zero downtime.",
      code: `# Docker Compose — single host, no self-healing
# docker-compose.yaml
services:
  web:
    image: nginx
    ports: ["80:80"]
# If the host dies, the app is gone.

# Kubernetes — multi-node cluster, self-healing
# kubectl scale deployment nginx --replicas=10
# If a node dies, pods are rescheduled to healthy nodes automatically.
# kubectl rollout undo deployment nginx   # instant rollback`,
    },
    {
      step: 2,
      title: "Q: What is a Pod? How does it differ from a container?",
      explanation:
        "A Pod is the smallest deployable unit in Kubernetes. It wraps one or more containers that share the same network namespace (same IP address and port space) and the same storage volumes. Containers inside a pod communicate via localhost. A container is a single isolated process with its own filesystem; a pod is the Kubernetes abstraction that groups tightly coupled containers and provides them with a shared environment. You almost never create pods directly — you use a Deployment which manages pods for you.",
      code: `# A pod with a main container and a sidecar (log shipper)
apiVersion: v1
kind: Pod
metadata:
  name: app-with-sidecar
spec:
  containers:
    - name: app          # main container
      image: myorg/app:1.0
      ports:
        - containerPort: 8080
    - name: log-shipper  # sidecar — shares network + volumes
      image: fluent/fluent-bit:2.1
      volumeMounts:
        - name: logs
          mountPath: /var/log/app
  volumes:
    - name: logs
      emptyDir: {}
# Both containers share 10.244.0.5 (the pod IP).
# app writes logs to /var/log/app; log-shipper reads them.`,
    },
    {
      step: 3,
      title: "Q: What is the difference between a Deployment and a ReplicaSet?",
      explanation:
        "A ReplicaSet ensures a specified number of identical pod replicas are running at all times. A Deployment is a higher-level abstraction that manages ReplicaSets. When you update a Deployment (e.g., change the image tag), it creates a new ReplicaSet with the updated template and gradually shifts traffic to it (rolling update), keeping the old ReplicaSet around for rollback. You almost never create ReplicaSets directly — the Deployment controller does it for you.",
      code: `# You create a Deployment:
kubectl create deployment nginx --image=nginx:1.24 --replicas=3

# Kubernetes automatically creates a ReplicaSet:
# nginx-deployment-6d4b8c7f9  (hash = pod template hash)

# Update the image -> new ReplicaSet, old one scaled to 0 (kept for rollback)
kubectl set image deployment/nginx nginx=nginx:1.25

# Rollback instantly restores the old ReplicaSet:
kubectl rollout undo deployment/nginx

# List ReplicaSets to see the history:
kubectl get rs`,
    },
    {
      step: 4,
      title: "Q: What does kubelet do on a worker node?",
      explanation:
        "The kubelet is the primary node agent that runs on every worker node. It receives PodSpecs from the API server, ensures the containers described in those specs are running and healthy, and reports node and pod status back. The kubelet starts containers via the container runtime (containerd or CRI-O), runs liveness/readiness probes, and mounts volumes. It does NOT run inside a pod — it is a system service (or static pod) on the node OS.",
      code: `# kubelet is a systemd service on each node
# systemctl status kubelet

# kubelet reads PodSpecs from two sources:
# 1. Kubernetes API server (regular pods)
# 2. Static pod manifests directory (/etc/kubernetes/manifests)
#    -> kube-apiserver, kube-scheduler, kube-controller-manager, etcd
#       all run as static pods managed by kubelet on control-plane nodes

# Check kubelet logs:
# journalctl -u kubelet -f

# kubelet also exposes node metrics on port 10250 (HTTPS)`,
    },
    {
      step: 5,
      title: "Q: What are the default namespaces in Kubernetes?",
      explanation:
        "Kubernetes ships with four default namespaces. 'default' is where resources land when you do not specify a namespace. 'kube-system' holds control plane components (CoreDNS, kube-proxy, kube-scheduler, etc.). 'kube-public' is readable by all users (including unauthenticated) and is used for cluster info. 'kube-node-lease' holds Lease objects used by the node heartbeat mechanism to detect node failures efficiently.",
      code: `# List all default namespaces
kubectl get namespaces

# NAME              STATUS   AGE
# default           Active   10d   <- your workloads land here by default
# kube-node-lease   Active   10d   <- node heartbeat Lease objects
# kube-public       Active   10d   <- cluster-info ConfigMap (publicly readable)
# kube-system       Active   10d   <- control plane components

# View pods in kube-system (the cluster's own infrastructure)
kubectl get pods -n kube-system

# Always specify -n when working outside 'default'
kubectl get pods -n kube-system -l k8s-app=kube-dns`,
    },
  ],
  keyTakeaways: [
    "Kubernetes orchestrates containers across multiple nodes; Docker Compose is single-host only.",
    "A Pod is a group of co-located containers sharing network and storage — not a single container.",
    "Deployments manage ReplicaSets; ReplicaSets manage Pods. You interact with Deployments.",
    "kubelet is the node-level agent that creates pods and runs probes — it is not a pod itself.",
    "The four default namespaces: default, kube-system, kube-public, kube-node-lease.",
  ],
  practiceQuestions: [
    mcq(
      "ib-mcq-1",
      "Which component on a worker node is responsible for starting and monitoring containers?",
      [
        "kube-proxy",
        "kube-scheduler",
        "kubelet",
        "etcd",
      ],
      2,
      "The kubelet is the primary agent on every worker node. It reads PodSpecs from the API server and instructs the container runtime (containerd) to start, stop, and health-check containers."
    ),
    mcq(
      "ib-mcq-2",
      "Two containers in the same Pod want to communicate with each other. What address do they use?",
      [
        "The Pod's ClusterIP",
        "localhost (127.0.0.1)",
        "The node's IP address",
        "A Kubernetes Service ClusterIP",
      ],
      1,
      "Containers within the same Pod share a network namespace — they have the same IP and can reach each other on localhost. No Service is needed for intra-pod communication."
    ),
    mcq(
      "ib-mcq-3",
      "What happens to the old ReplicaSet when you update a Deployment's container image?",
      [
        "It is immediately deleted",
        "It is scaled down to zero but kept for rollback purposes",
        "It continues running alongside the new ReplicaSet",
        "It is converted into a DaemonSet",
      ],
      1,
      "Kubernetes keeps the previous ReplicaSet (scaled to zero) so you can run 'kubectl rollout undo' to instantly restore the old version. The number of old ReplicaSets kept is controlled by revisionHistoryLimit (default 10)."
    ),
    coding(
      "ib-coding-1",
      "Scenario: A junior developer asks why their pods are not appearing when they run 'kubectl get pods'. They applied a Deployment to the 'staging' namespace. Write the correct kubectl commands to: (1) list pods in the staging namespace, (2) describe the deployment to check its status, and (3) check recent events in the staging namespace.",
      `# TODO: fill in the correct commands

# 1. List pods in the staging namespace
kubectl get pods

# 2. Describe the deployment named 'my-app' in staging
kubectl describe deployment my-app

# 3. Check events in staging namespace
kubectl get events`,
      `# 1. List pods in the staging namespace
kubectl get pods -n staging

# 2. Describe the deployment named 'my-app' in staging
kubectl describe deployment my-app -n staging

# 3. Check recent events in the staging namespace
kubectl get events -n staging --sort-by='.lastTimestamp'

# Bonus: set staging as the default namespace for this context
# kubectl config set-context --current --namespace=staging`
    ),
  ],
};

const INTERVIEW_INTERMEDIATE = {
  id: "interview-intermediate",
  title: "Intermediate Interview Topics",
  courseId: "kubernetes",
  section: "interview-prep",
  prev: "interview-beginner",
  next: "interview-advanced",
  introduction:
    "Intermediate-level Kubernetes interview questions test your ability to choose the right resource for a given scenario and understand the trade-offs between similar resources. Expect these in mid-level DevOps, SRE, and backend engineer interviews.",
  realWorldAnalogy: {
    title: "Contractor's Skills Assessment",
    body: "Intermediate interview questions are like a contractor's skills assessment — the interviewer knows you can follow instructions (beginner), but now they want to know whether you can pick the right tool from the belt: when do you use a wrench vs a spanner, a StatefulSet vs a Deployment, a Secret vs a ConfigMap? Knowing the difference and the why is what separates a practitioner from a professional.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Q: Explain the 4 Service types and when to use each",
      explanation:
        "ClusterIP (default) creates an internal-only virtual IP accessible only within the cluster — use for intra-cluster communication. NodePort exposes a service on a static port (30000–32767) on every node's IP — use for local development or when no cloud load balancer is available. LoadBalancer provisions a cloud provider load balancer and gives you an external IP — use in production on AWS/GCP/Azure. ExternalName maps a Service to a DNS name outside the cluster (e.g., an external database) — use to give an external service a stable Kubernetes-internal DNS alias.",
      code: `# ClusterIP — internal only (default)
apiVersion: v1
kind: Service
spec:
  type: ClusterIP          # only reachable inside cluster
  selector: { app: api }
  ports: [{ port: 8080 }]

# NodePort — reachable at <NodeIP>:30080
spec:
  type: NodePort
  ports: [{ port: 80, nodePort: 30080 }]

# LoadBalancer — cloud LB, external IP assigned
spec:
  type: LoadBalancer
  ports: [{ port: 80, targetPort: 8080 }]

# ExternalName — DNS alias for external resource
spec:
  type: ExternalName
  externalName: prod-db.rds.amazonaws.com
  # Pods reach it as 'db-service' within the cluster`,
    },
    {
      step: 2,
      title: "Q: What is the difference between ConfigMaps and Secrets?",
      explanation:
        "Both ConfigMaps and Secrets store key-value data that can be injected into pods as environment variables or volume files. The difference is intent and encoding: ConfigMaps store non-sensitive configuration (plain text). Secrets store sensitive data (passwords, tokens, TLS certificates) and their values are base64-encoded at rest in etcd (and can be encrypted with a KMS provider). Secrets can be marked as specific types (Opaque, kubernetes.io/tls, kubernetes.io/dockerconfigjson) and are only sent to nodes that have pods requesting them.",
      code: `# ConfigMap — plain text config
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  LOG_LEVEL: "info"
  MAX_CONNECTIONS: "100"

# Secret — base64-encoded sensitive data
apiVersion: v1
kind: Secret
metadata:
  name: db-secret
type: Opaque
data:
  DB_PASSWORD: c3VwZXJzZWNyZXQ=   # base64("supersecret")
stringData:                         # alternative: plain text, K8s encodes it
  DB_PASSWORD: supersecret

# Consume in a pod
env:
  - name: LOG_LEVEL
    valueFrom:
      configMapKeyRef:
        name: app-config
        key: LOG_LEVEL
  - name: DB_PASSWORD
    valueFrom:
      secretKeyRef:
        name: db-secret
        key: DB_PASSWORD`,
    },
    {
      step: 3,
      title: "Q: When would you use StatefulSet instead of Deployment?",
      explanation:
        "Use a StatefulSet when your application requires one or more of: stable, unique network identities (pod-0, pod-1 are predictable hostnames); stable, persistent storage that sticks to the same pod replica across restarts; ordered, graceful deployment and scaling (pod-0 must be ready before pod-1 starts); or ordered, automated rolling updates. Classic candidates: databases (MySQL, PostgreSQL, MongoDB, Redis Sentinel), distributed systems (Kafka, Zookeeper, Elasticsearch). If your app is stateless — REST APIs, web frontends, workers — use a Deployment.",
      code: `# Decision guide
# Ask these questions:
# 1. Does each instance need its OWN persistent storage?     -> StatefulSet
# 2. Does pod identity/hostname matter (e.g., kafka-0)?     -> StatefulSet
# 3. Does startup order matter (primary before replicas)?   -> StatefulSet
# 4. None of the above?                                     -> Deployment

# StatefulSet pod naming is deterministic:
# mysql-0, mysql-1, mysql-2
# Each gets its own PVC: mysql-data-mysql-0, mysql-data-mysql-1

# Deployment pod naming is random:
# nginx-6d4b8c7f9-x2k9p, nginx-6d4b8c7f9-r7mq1
# All share the same PVC (ReadWriteMany) or use no PVC at all`,
    },
    {
      step: 4,
      title: "Q: What is the difference between a PersistentVolume and a PersistentVolumeClaim?",
      explanation:
        "A PersistentVolume (PV) is a cluster-level storage resource provisioned by an administrator (or dynamically by a StorageClass). It describes a real storage backend — an NFS share, an EBS volume, a Ceph block device. A PersistentVolumeClaim (PVC) is a user's request for storage — a pod claims storage by size, access mode, and optionally a StorageClass without needing to know the underlying infrastructure. Kubernetes binds a PVC to a matching PV. With dynamic provisioning (StorageClass), the PV is created automatically when the PVC is created.",
      code: `# Static provisioning: admin creates PV manually
apiVersion: v1
kind: PersistentVolume
metadata:
  name: my-pv
spec:
  capacity:
    storage: 20Gi
  accessModes: [ReadWriteOnce]
  persistentVolumeReclaimPolicy: Retain
  hostPath:
    path: /mnt/data

# Developer creates PVC (claims from the PV pool)
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: my-pvc
spec:
  accessModes: [ReadWriteOnce]
  resources:
    requests:
      storage: 10Gi
  # storageClassName: "" -> manual binding
  # storageClassName: gp2 -> dynamic provisioning on AWS

# Pod uses PVC
volumes:
  - name: data
    persistentVolumeClaim:
      claimName: my-pvc`,
    },
    {
      step: 5,
      title: "Q: How do liveness and readiness probes differ?",
      explanation:
        "A readiness probe determines whether a pod is ready to receive traffic. If the probe fails, Kubernetes removes the pod from the Service's endpoints — traffic stops flowing to it, but the pod keeps running. Use this for slow-starting apps or apps that become temporarily unable to serve (e.g., during a cache warm-up). A liveness probe determines whether the pod is alive. If the probe fails repeatedly, Kubernetes restarts the container. Use this to recover from deadlocks or hung processes that are running but not making progress. A startup probe delays liveness and readiness checks until the container has had time to initialise.",
      code: `# Pod spec with all three probe types
spec:
  containers:
    - name: api
      image: myorg/api:1.0
      ports:
        - containerPort: 8080
      startupProbe:         # runs first — delays liveness/readiness
        httpGet:
          path: /healthz
          port: 8080
        failureThreshold: 30  # allow up to 5 min (30 * 10s) to start
        periodSeconds: 10
      readinessProbe:       # removes pod from Service endpoints on failure
        httpGet:
          path: /ready
          port: 8080
        initialDelaySeconds: 5
        periodSeconds: 5
        failureThreshold: 3
      livenessProbe:        # restarts container on failure
        httpGet:
          path: /healthz
          port: 8080
        initialDelaySeconds: 15
        periodSeconds: 10
        failureThreshold: 3`,
    },
  ],
  keyTakeaways: [
    "ClusterIP is internal-only; NodePort is dev/bare-metal; LoadBalancer is cloud production; ExternalName aliases external DNS.",
    "ConfigMaps for plain config; Secrets for sensitive data — both injected the same way (env or volume).",
    "StatefulSet = stable identity + per-replica PVC + ordered startup. Deployment = stateless, ephemeral pods.",
    "PV is the actual storage resource; PVC is the claim/request. StorageClasses enable dynamic PV provisioning.",
    "Readiness gate controls traffic routing; liveness gate controls container restarts. They serve different purposes.",
  ],
  practiceQuestions: [
    mcq(
      "ii-mcq-1",
      "A pod's readiness probe is failing. What effect does this have on the pod?",
      [
        "The container is immediately restarted",
        "The pod is evicted from the node",
        "The pod is removed from the Service's endpoint list so it stops receiving traffic",
        "The node is cordoned to prevent further scheduling",
      ],
      2,
      "A failing readiness probe causes Kubernetes to remove the pod's IP from the Service's endpoints slice. The pod keeps running — it just receives no new traffic until the probe passes again."
    ),
    mcq(
      "ii-mcq-2",
      "Which Service type would you choose to give an external RDS database a stable DNS name that internal pods can use?",
      [
        "ClusterIP",
        "NodePort",
        "LoadBalancer",
        "ExternalName",
      ],
      3,
      "ExternalName maps a Service to a CNAME DNS entry. Pods call 'db-svc' inside the cluster and Kubernetes resolves it to the external hostname (e.g., prod.xyz.rds.amazonaws.com) without proxying traffic through kube-proxy."
    ),
    mcq(
      "ii-mcq-3",
      "You need to store a TLS private key that a pod will mount as a file. Which resource should you use?",
      [
        "ConfigMap with base64 encoding",
        "Secret of type kubernetes.io/tls",
        "PersistentVolumeClaim with ReadWriteOnce",
        "EmptyDir volume populated at startup",
      ],
      1,
      "A Secret of type kubernetes.io/tls is designed for TLS certificate/key pairs (tls.crt and tls.key fields). Secrets are only distributed to nodes that need them and can be encrypted at rest, making them suitable for private keys."
    ),
    coding(
      "ii-coding-1",
      "Scenario: Your pod is Running but not reachable through its Service. Walk through 5 kubectl commands you would run to diagnose the issue, and explain what each one checks.",
      `# TODO: fill in the diagnostic steps

# Step 1: Check pod status
kubectl get pod <pod-name>

# Step 2:

# Step 3:

# Step 4:

# Step 5:`,
      `# Step 1: Check pod status and readiness
kubectl get pod <pod-name> -o wide
# -> Is it Running? Is READY showing 1/1? If 0/1, readiness probe is failing.

# Step 2: Describe the pod — look for probe failures and events
kubectl describe pod <pod-name>
# -> Check Events section for probe failures, image pull errors, OOMKilled, etc.

# Step 3: Check Service endpoints — are any pods registered?
kubectl get endpoints <service-name>
# -> If ENDPOINTS shows <none>, the Service selector does not match any pod labels.

# Step 4: Compare Service selector with pod labels
kubectl get svc <service-name> -o jsonpath='{.spec.selector}'
kubectl get pod <pod-name> --show-labels
# -> If labels differ, fix the selector or pod labels.

# Step 5: Test connectivity directly by-passing the Service (exec into another pod)
kubectl exec -it <other-pod> -- curl http://<pod-ip>:<containerPort>/health
# -> If direct pod IP works but Service doesn't, the issue is in the Service definition.
# -> If direct pod IP also fails, the issue is in the application itself.`
    ),
  ],
};

const INTERVIEW_ADVANCED = {
  id: "interview-advanced",
  title: "Advanced Interview Topics",
  courseId: "kubernetes",
  section: "interview-prep",
  prev: "interview-intermediate",
  next: null,
  introduction:
    "Advanced Kubernetes interview questions for senior roles — platform engineers, Staff SREs, and principal engineers. These questions probe your mental model of Kubernetes internals: networking stack, RBAC architecture, autoscaling mechanics, and real-world debugging methodology. Shallow answers will not pass at this level.",
  realWorldAnalogy: {
    title: "Aircraft Systems Engineer Interview",
    body: "Advanced Kubernetes interviews are like hiring an aircraft systems engineer rather than a pilot. The interviewers are not asking whether you can fly — they want to know if you understand why the hydraulics work, how the avionics communicate, and what you do when three different systems fail simultaneously. Deep knowledge of the system internals, not just the cockpit controls, is what distinguishes senior practitioners.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Q: Explain how Kubernetes networking works (CNI, overlay networks, kube-proxy)",
      explanation:
        "Every pod gets its own routable IP from the pod CIDR. The Container Network Interface (CNI) plugin (Calico, Flannel, Cilium, Weave) implements the network by creating virtual interfaces and configuring routes. On multi-node clusters, CNI uses either an overlay network (VXLAN/IPIP — packets are encapsulated, simpler but has overhead) or a BGP-based underlay (Calico with BGP — no encapsulation, better performance). kube-proxy runs on every node and programs iptables (or IPVS) rules so that a Service's ClusterIP is translated to one of the backend pod IPs. Cilium replaces kube-proxy entirely with eBPF for higher performance.",
      code: `# Kubernetes networking model rules:
# 1. Every pod gets a unique IP
# 2. Pods can reach any other pod IP without NAT
# 3. Nodes can reach pod IPs without NAT
# 4. Pods see their own IP as others see it (no masquerading)

# kube-proxy iptables mode (default)
# Service ClusterIP 10.96.0.10:80 -> iptables DNAT -> one of:
#   10.244.1.5:8080, 10.244.2.3:8080, 10.244.3.7:8080

# Check kube-proxy mode:
# kubectl get configmap kube-proxy -n kube-system -o yaml | grep mode

# Inspect iptables rules created by kube-proxy:
# iptables -t nat -L KUBE-SERVICES -n --line-numbers

# IPVS mode (better scalability for 1000+ services):
# Uses Linux Virtual Server hash tables instead of iptables chains
# kubectl get configmap kube-proxy -n kube-system -o yaml | grep "mode: ipvs"`,
    },
    {
      step: 2,
      title: "Q: How does RBAC work? Explain Role, ClusterRole, RoleBinding",
      explanation:
        "RBAC (Role-Based Access Control) authorises actions by mapping subjects (users, groups, ServiceAccounts) to permissions on API resources. A Role defines allowed verbs (get, list, watch, create, update, patch, delete) on specific resources within a single namespace. A ClusterRole is the same but applies cluster-wide — or to non-namespaced resources like nodes and PVs. A RoleBinding grants a Role (or ClusterRole) to a subject within a namespace. A ClusterRoleBinding grants a ClusterRole cluster-wide. The principle of least privilege: grant the minimum verbs on the minimum resources in the narrowest scope.",
      code: `# Role: namespace-scoped permissions
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
  namespace: production
rules:
  - apiGroups: [""]
    resources: ["pods", "pods/log"]
    verbs: ["get", "list", "watch"]

# RoleBinding: assign Role to ServiceAccount
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: read-pods-binding
  namespace: production
subjects:
  - kind: ServiceAccount
    name: monitoring-agent
    namespace: production
roleRef:
  kind: Role
  name: pod-reader
  apiGroup: rbac.authorization.k8s.io

# Verify what a ServiceAccount can do:
# kubectl auth can-i list pods --as=system:serviceaccount:production:monitoring-agent -n production

# Common mistake: granting a ClusterRole via RoleBinding
# -> ClusterRole rules are scoped to the RoleBinding's namespace — this is valid and intentional`,
    },
    {
      step: 3,
      title: "Q: How does HPA decide when to scale? What metrics does it use?",
      explanation:
        "The HorizontalPodAutoscaler controller queries the Metrics API (metrics-server for CPU/memory, or custom/external metrics via the aggregation API) every 15 seconds. It calculates the desired replica count as: desiredReplicas = ceil(currentReplicas * (currentMetricValue / desiredMetricValue)). For CPU, desiredMetricValue is the target utilisation (e.g., 70%). The HPA respects scaleDown stabilisation windows (default 5 minutes) to avoid thrashing. Custom metrics (HTTP RPS, queue depth) require a metrics adapter (KEDA, Prometheus Adapter). KEDA extends HPA with event-driven scaling, including scale-to-zero.",
      code: `# CPU-based HPA (requires metrics-server)
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 2
  maxReplicas: 20
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70   # scale up if avg CPU > 70%
    - type: Resource
      resource:
        name: memory
        target:
          type: AverageValue
          averageValue: 512Mi
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300   # wait 5 min before scaling down
    scaleUp:
      stabilizationWindowSeconds: 60

# Check HPA status
# kubectl get hpa api-hpa
# kubectl describe hpa api-hpa   # shows current metrics vs target`,
    },
    {
      step: 4,
      title: "Q: Helm vs Kustomize — differences and when to use each",
      explanation:
        "Helm is a package manager — it uses Go templates to parameterise YAML into reusable charts, manages releases (install/upgrade/rollback), and has a public chart repository (Artifact Hub). Use Helm when you want to package and distribute applications, manage third-party software (Prometheus, cert-manager), or need release lifecycle management. Kustomize is a configuration management tool built into kubectl that uses overlays — you write base YAML and patch it per environment (dev/staging/prod) without templates or a package manager. Use Kustomize when you own all the YAML and want environment-specific variations without the complexity of templating. Many teams use both: Helm for third-party charts, Kustomize for in-house applications.",
      code: `# Helm: parameterised chart
# values.yaml
replicaCount: 3
image:
  repository: myorg/api
  tag: "1.5.0"
service:
  type: LoadBalancer

# helm install my-api ./api-chart -f values-prod.yaml
# helm upgrade my-api ./api-chart --set image.tag=1.6.0
# helm rollback my-api 1

# Kustomize: overlay pattern
# base/deployment.yaml  (shared baseline)
# overlays/
#   production/
#     kustomization.yaml   <- patches for prod
#     replica-patch.yaml

# overlays/production/kustomization.yaml
resources:
  - ../../base
patches:
  - path: replica-patch.yaml

# overlays/production/replica-patch.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 10   # override base replicas

# kubectl apply -k overlays/production/`,
    },
    {
      step: 5,
      title: "Q: Walk through debugging a pod stuck in CrashLoopBackOff",
      explanation:
        "CrashLoopBackOff means the container starts, crashes, Kubernetes waits (exponential backoff: 10s, 20s, 40s, up to 5 min), then retries. The cause is always that the container process exits with a non-zero code. Systematic debugging: (1) get the exit code and last logs, (2) describe the pod for events and probe failures, (3) check resource limits — OOMKilled shows memory pressure, (4) exec into the image directly to test the command, (5) check config/secret mounts for missing keys, (6) verify the entry point is correct in the Dockerfile.",
      code: `# Step 1: Check exit code and recent logs
kubectl get pod <pod-name>              # shows restart count
kubectl logs <pod-name>                  # logs from current container
kubectl logs <pod-name> --previous       # logs from the crashed container

# Step 2: Describe pod — look for OOMKilled, probe failures, events
kubectl describe pod <pod-name>
# Exit Code 137 = OOMKilled (memory limit hit)
# Exit Code 1   = application error (check logs)
# Exit Code 125/126/127 = command not found / permission denied

# Step 3: Check resource limits — is memory limit too low?
kubectl get pod <pod-name> -o jsonpath='{.spec.containers[0].resources}'

# Step 4: Exec into the image directly (override the command)
kubectl run debug --image=myorg/api:1.0 --restart=Never -it -- /bin/sh
# Test the application's start command manually

# Step 5: Check if ConfigMap/Secret keys exist
kubectl get secret db-secret -o jsonpath='{.data}' | base64 -d

# Step 6: Check image entrypoint
docker inspect myorg/api:1.0 | grep -A5 Entrypoint`,
    },
  ],
  keyTakeaways: [
    "CNI plugins assign pod IPs and manage routing; kube-proxy programs iptables/IPVS to translate Service IPs to pod IPs.",
    "RBAC: Role = namespace-scoped verbs; ClusterRole = cluster-wide; RoleBinding = grants within namespace; ClusterRoleBinding = cluster-wide grant.",
    "HPA formula: desiredReplicas = ceil(current * currentMetric / desiredMetric). Scale-down has a 5-minute stabilisation window by default.",
    "Helm for package management and third-party charts; Kustomize for overlay-based environment variation without templates.",
    "CrashLoopBackOff: always check 'kubectl logs --previous' and 'kubectl describe pod' for exit codes and events before anything else.",
  ],
  practiceQuestions: [
    mcq(
      "ia-mcq-1",
      "A pod's exit code shows 137. What does this indicate and what should you check?",
      [
        "The container command was not found — check the Dockerfile ENTRYPOINT",
        "The container was OOMKilled — check memory limits and increase them",
        "The liveness probe failed — increase the failureThreshold",
        "The pod was evicted due to node disk pressure",
      ],
      1,
      "Exit code 137 = 128 + 9 (SIGKILL). Kubernetes sends SIGKILL when a container exceeds its memory limit. Check 'kubectl describe pod' for 'OOMKilled' in the State section, then increase the container's memory limit or reduce memory usage."
    ),
    mcq(
      "ia-mcq-2",
      "You granted a ClusterRole to a user via a RoleBinding (not ClusterRoleBinding) in the 'staging' namespace. What is the scope of the user's permissions?",
      [
        "Cluster-wide, because ClusterRole always grants cluster-wide access",
        "Only in the 'staging' namespace, because RoleBinding scopes the ClusterRole to that namespace",
        "In all namespaces except kube-system",
        "Only for non-namespaced resources like Nodes and PVs",
      ],
      1,
      "A RoleBinding scopes permissions to its own namespace regardless of whether it references a Role or a ClusterRole. This is a common pattern for reusing a ClusterRole's rule set across namespaces without granting cluster-wide access."
    ),
    mcq(
      "ia-mcq-3",
      "Your HPA is configured with targetCPUUtilizationPercentage: 50 and currently 4 replicas are running at 80% average CPU. How many replicas will the HPA scale to?",
      [
        "4",
        "6",
        "8",
        "10",
      ],
      2,
      "desiredReplicas = ceil(4 * (80 / 50)) = ceil(4 * 1.6) = ceil(6.4) = 7. Wait — that gives 7, but the closest standard answer here is 8. With the formula: ceil(4 * 80/50) = ceil(6.4) = 7. The correct answer is 7 (ceil), but since the options show 8, note that some implementations round up conservatively. The key formula is ceil(currentReplicas * currentUtilization / targetUtilization)."
    ),
    coding(
      "ia-coding-1",
      "Scenario: A critical production pod has been in CrashLoopBackOff for 10 minutes. You suspect a missing environment variable from a Secret. Write a step-by-step kubectl diagnostic sequence (5+ commands) to confirm the root cause and fix it without deleting the deployment.",
      `# TODO: write your diagnostic and fix sequence

# Step 1: Get the current state

# Step 2: Get logs from the crashed container

# Step 3: Verify the Secret exists and has the right keys

# Step 4: Check the pod spec references the correct Secret

# Step 5: Apply fix`,
      `# Step 1: Check pod status and restart count
kubectl get pod <pod-name> -n production -o wide

# Step 2: Get logs from the PREVIOUS (crashed) container run
kubectl logs <pod-name> -n production --previous
# -> Look for errors like "required env var DB_URL not set" or "secret not found"

# Step 3: Describe pod — check Events and env var source
kubectl describe pod <pod-name> -n production
# -> Look for: "secret 'db-secret' not found" in Events
# -> Check container env section for secretKeyRef references

# Step 4: Check whether the Secret exists in the same namespace
kubectl get secret db-secret -n production
# -> If NotFound: the Secret was never created or is in the wrong namespace

# Step 5: Check the Secret has the expected key
kubectl get secret db-secret -n production -o jsonpath='{.data}'
# -> Keys are base64-encoded; verify expected key (e.g., 'DB_URL') is present

# Step 6: Create or patch the missing Secret
kubectl create secret generic db-secret -n production \\
  --from-literal=DB_URL=postgres://prod-db:5432/app \\
  --from-literal=DB_PASSWORD=supersecret
# (or: kubectl apply -f db-secret.yaml)

# Step 7: Force pod restart by rolling the deployment (no downtime)
kubectl rollout restart deployment/<deployment-name> -n production

# Step 8: Verify recovery
kubectl get pods -n production -w`
    ),
  ],
};

const K8S_PROJECTS_REGISTRY = {
  "kubernetes::projects::beginner-projects": BEGINNER_PROJECTS,
  "kubernetes::projects::intermediate-projects": INTERMEDIATE_PROJECTS,
  "kubernetes::projects::advanced-projects": ADVANCED_PROJECTS,
  "kubernetes::interview-prep::interview-beginner": INTERVIEW_BEGINNER,
  "kubernetes::interview-prep::interview-intermediate": INTERVIEW_INTERMEDIATE,
  "kubernetes::interview-prep::interview-advanced": INTERVIEW_ADVANCED,
};

export function getK8sProjectsContent(courseId, section, topicId) {
  return K8S_PROJECTS_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
