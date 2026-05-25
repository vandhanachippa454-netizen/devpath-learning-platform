/* topicsK8sAdvanced.js — Kubernetes Advanced + Projects + Interview Prep */

function mcq(id, question, options, answerIndex, explanation) {
  return { type: "mcq", id, question, options, answerIndex, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

/* ── 1. Kubernetes Networking Advanced ─────────────────────────────────────── */
const TOPIC_NETWORKING_ADVANCED = {
  id: "networking-advanced",
  title: "Kubernetes Networking Advanced",
  courseId: "kubernetes",
  section: "advanced",
  prev: null,
  next: "k8s-security",
  introduction: `Kubernetes networking relies on the Container Network Interface (CNI) plugin to provide pod-to-pod communication across nodes. Every pod gets a unique cluster-wide IP address, and CNI plugins like Calico and Flannel implement the underlying overlay or underlay networks. Network Policies act as a firewall for pod traffic, letting you restrict ingress and egress at the pod level using label selectors.`,
  realWorldAnalogy: {
    title: "City Road System Analogy",
    body: `CNI plugins are like the road construction crews that build and maintain roads (network routes) between neighbourhoods (nodes). Without them, cars (packets) have no roads to travel. Network Policies are traffic lights and toll booths — they allow or block traffic on specific roads between specific neighbourhoods based on rules.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CNI Plugins Overview",
      explanation: "CNI (Container Network Interface) plugins are responsible for allocating IP addresses to pods and setting up network routes. Flannel uses a simple overlay (VXLAN), while Calico supports both overlay and BGP-based underlay with advanced NetworkPolicy enforcement.",
      code: `# Install Calico CNI (after kubeadm init)
kubectl apply -f https://raw.githubusercontent.com/projectcalico/calico/v3.27.0/manifests/calico.yaml

# Install Flannel CNI
kubectl apply -f https://github.com/flannel-io/flannel/releases/latest/download/kube-flannel.yml

# Verify CNI pods are running
kubectl get pods -n kube-system | grep -E "calico|flannel"

# Check node network readiness
kubectl get nodes -o wide
# INTERNAL-IP column shows the node IP assigned by CNI`
    },
    {
      step: 2,
      title: "Calico Network Policy — Deny All Ingress",
      explanation: "A default-deny NetworkPolicy blocks all ingress traffic to pods in a namespace. You then add explicit allow policies to permit only required traffic.",
      code: `# default-deny-ingress.yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-ingress
  namespace: production
spec:
  podSelector: {}        # applies to ALL pods in namespace
  policyTypes:
    - Ingress             # only block ingress; egress still open`
    },
    {
      step: 3,
      title: "Allow Specific Ingress Traffic",
      explanation: "Once default-deny is in place, create policies that allow only legitimate traffic — for example, allowing the frontend to call the backend on port 8080.",
      code: `# allow-frontend-to-backend.yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-frontend-to-backend
  namespace: production
spec:
  podSelector:
    matchLabels:
      app: backend           # this policy targets backend pods
  policyTypes:
    - Ingress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: frontend  # only allow traffic from frontend pods
      ports:
        - protocol: TCP
          port: 8080`
    },
    {
      step: 4,
      title: "Egress Network Policy",
      explanation: "Egress policies control outbound traffic from pods. This example allows backend pods to reach a database on port 5432 but blocks all other egress.",
      code: `# allow-backend-to-db.yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-backend-to-db
  namespace: production
spec:
  podSelector:
    matchLabels:
      app: backend
  policyTypes:
    - Egress
  egress:
    - to:
        - podSelector:
            matchLabels:
              app: postgres
      ports:
        - protocol: TCP
          port: 5432
    - to:                   # always allow DNS resolution
        - namespaceSelector: {}
      ports:
        - protocol: UDP
          port: 53`
    }
  ],
  keyTakeaways: [
    "CNI plugins (Calico, Flannel) provide the network fabric for pod-to-pod communication across nodes.",
    "Calico supports both NetworkPolicy and HostEndpoint policies; Flannel is simpler and uses VXLAN overlay.",
    "A default-deny NetworkPolicy with podSelector: {} blocks all ingress or egress for the entire namespace.",
    "Always add an explicit DNS egress rule (UDP 53) when using egress deny-all policies.",
    "Network Policies are additive — multiple policies on the same pod are OR'd together."
  ],
  practiceQuestions: [
    mcq("na-q1", "Which CNI plugin supports BGP-based routing without an overlay network?",
      ["Flannel", "Calico", "Weave Net", "Cilium"],
      1,
      "Calico supports native BGP routing (underlay) as well as VXLAN overlay. Flannel primarily uses VXLAN overlay."
    ),
    mcq("na-q2", "A NetworkPolicy with an empty podSelector ({}) applies to:",
      ["Only pods with no labels", "All pods in the namespace", "All pods in the cluster", "Only pods in kube-system"],
      1,
      "An empty podSelector matches all pods in the namespace where the NetworkPolicy is created."
    ),
    mcq("na-q3", "What happens to traffic not matched by any NetworkPolicy rule when a default-deny policy exists?",
      ["Traffic is allowed by default", "Traffic is dropped", "Traffic is logged and allowed", "Traffic is redirected to kube-proxy"],
      1,
      "With a default-deny policy in place, any traffic not explicitly permitted by another NetworkPolicy rule is dropped."
    ),
    mcq("na-q4", "Which port must typically be allowed in egress policies to ensure pod DNS resolution works?",
      ["TCP 443", "TCP 80", "UDP 53", "TCP 6443"],
      2,
      "DNS queries use UDP port 53. Without an egress rule allowing UDP 53, pods cannot resolve service names."
    ),
    coding("na-c1",
      "Write a NetworkPolicy YAML that allows pods with label `role: api` to receive ingress traffic ONLY from pods with label `role: gateway` on port 3000, and denies all other ingress.",
      `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-ingress-policy
  namespace: default
spec:
  podSelector:
    # TODO: target api pods
  policyTypes:
    - Ingress
  ingress:
    - from:
        # TODO: allow only gateway pods
      ports:
        # TODO: allow port 3000`,
      `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-ingress-policy
  namespace: default
spec:
  podSelector:
    matchLabels:
      role: api
  policyTypes:
    - Ingress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              role: gateway
      ports:
        - protocol: TCP
          port: 3000`
    )
  ]
};

/* ── 2. Security ─────────────────────────────────────────────────────────────── */
const TOPIC_K8S_SECURITY = {
  id: "k8s-security",
  title: "Security",
  courseId: "kubernetes",
  section: "advanced",
  prev: "networking-advanced",
  next: "helm",
  introduction: `Kubernetes security is layered across authentication, authorisation, and admission control. RBAC (Role-Based Access Control) defines who can do what to which resources. ServiceAccounts give pods an identity for API server calls. Pod Security Standards (Baseline/Restricted) enforce safe pod configurations. Secrets can be encrypted at rest using EncryptionConfiguration, and SecurityContexts restrict what a container can do at the OS level.`,
  realWorldAnalogy: {
    title: "Corporate Building Security Analogy",
    body: `Authentication is the badge reader at the front door — it verifies who you are. RBAC is the access control list for each room — your badge may open the server room but not the CEO's office. Pod Security Standards are health and safety rules for every office: no open flames, mandatory fire extinguishers. SecurityContexts are personal protective equipment rules: you must wear a hard hat in the warehouse, regardless of who you are.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "RBAC — Roles and RoleBindings",
      explanation: "A Role defines permissions within a namespace. A ClusterRole applies cluster-wide. RoleBinding and ClusterRoleBinding attach roles to subjects (users, groups, ServiceAccounts).",
      code: `# developer-role.yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: developer
  namespace: development
rules:
  - apiGroups: [""]
    resources: ["pods", "services", "configmaps"]
    verbs: ["get", "list", "watch", "create", "update", "patch"]
  - apiGroups: ["apps"]
    resources: ["deployments", "replicasets"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: developer-binding
  namespace: development
subjects:
  - kind: User
    name: jane
    apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: Role
  name: developer
  apiGroup: rbac.authorization.k8s.io`
    },
    {
      step: 2,
      title: "ClusterRole for Read-Only Access",
      explanation: "ClusterRoles are useful for viewing resources across all namespaces. They can also be bound to a specific namespace using a RoleBinding (not ClusterRoleBinding).",
      code: `# readonly-clusterrole.yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: read-only-viewer
rules:
  - apiGroups: ["", "apps", "batch"]
    resources: ["*"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: read-only-viewer-binding
subjects:
  - kind: Group
    name: monitoring-team
    apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: ClusterRole
  name: read-only-viewer
  apiGroup: rbac.authorization.k8s.io

# Check effective permissions
kubectl auth can-i list pods --namespace=production --as=jane`
    },
    {
      step: 3,
      title: "ServiceAccounts & Pod Identity",
      explanation: "Pods use ServiceAccounts to authenticate to the Kubernetes API. By default, each namespace has a 'default' ServiceAccount. Create dedicated ServiceAccounts with minimal permissions for each workload.",
      code: `# Create a ServiceAccount
kubectl create serviceaccount app-sa -n production

# Bind a Role to the ServiceAccount
kubectl create rolebinding app-sa-binding \\
  --role=developer \\
  --serviceaccount=production:app-sa \\
  -n production

# Use the ServiceAccount in a Pod
apiVersion: v1
kind: Pod
metadata:
  name: myapp
  namespace: production
spec:
  serviceAccountName: app-sa   # assign the SA
  automountServiceAccountToken: false  # disable auto-mount if not needed
  containers:
    - name: myapp
      image: myapp:1.0`
    },
    {
      step: 4,
      title: "SecurityContext — Restrict Container Privileges",
      explanation: "A SecurityContext at the pod or container level controls Linux capabilities, user IDs, and filesystem permissions. Running as non-root and with a read-only filesystem are baseline hardening steps.",
      code: `# secure-pod.yaml
apiVersion: v1
kind: Pod
metadata:
  name: secure-app
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 1000
    runAsGroup: 3000
    fsGroup: 2000
  containers:
    - name: app
      image: myapp:1.0
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]         # drop all Linux capabilities
          add: ["NET_BIND_SERVICE"]  # add back only what's needed
      volumeMounts:
        - name: tmp
          mountPath: /tmp       # writable temp volume since rootfs is RO
  volumes:
    - name: tmp
      emptyDir: {}`
    }
  ],
  keyTakeaways: [
    "RBAC uses Roles (namespaced) and ClusterRoles (cluster-wide) bound to users/groups/ServiceAccounts via Bindings.",
    "Always follow least-privilege: grant only the verbs and resources a workload genuinely needs.",
    "Create dedicated ServiceAccounts per workload; avoid using the default ServiceAccount.",
    "SecurityContext settings (runAsNonRoot, readOnlyRootFilesystem, drop capabilities) harden pods at the OS level.",
    "Use `kubectl auth can-i` to verify RBAC permissions before deploying."
  ],
  practiceQuestions: [
    mcq("sec-q1", "Which Kubernetes object grants permissions cluster-wide (across all namespaces)?",
      ["Role", "RoleBinding", "ClusterRole", "ServiceAccount"],
      2,
      "ClusterRole defines permissions that apply across all namespaces or to non-namespaced resources. A Role only applies within its namespace."
    ),
    mcq("sec-q2", "What does `automountServiceAccountToken: false` do in a Pod spec?",
      ["Disables the ServiceAccount entirely", "Prevents the SA token from being mounted as a volume", "Removes RBAC permissions", "Deletes the ServiceAccount"],
      1,
      "Setting automountServiceAccountToken: false prevents Kubernetes from automatically mounting the ServiceAccount's JWT token into the pod, reducing the attack surface."
    ),
    mcq("sec-q3", "Which SecurityContext field prevents a process from gaining more privileges than its parent?",
      ["runAsNonRoot", "readOnlyRootFilesystem", "allowPrivilegeEscalation", "capabilities"],
      2,
      "Setting allowPrivilegeEscalation: false prevents processes from using setuid binaries or other mechanisms to gain elevated privileges."
    ),
    mcq("sec-q4", "A RoleBinding references a ClusterRole. What is the scope of the permissions granted?",
      ["Cluster-wide", "Only within the RoleBinding's namespace", "Only to cluster-level resources", "No permissions are granted"],
      1,
      "When a RoleBinding (namespaced) references a ClusterRole, the permissions defined in the ClusterRole are scoped to the RoleBinding's namespace only."
    ),
    coding("sec-c1",
      "Write a Role YAML named `pod-reader` in namespace `staging` that allows `get`, `list`, and `watch` on pods. Then write a RoleBinding that binds it to a ServiceAccount named `monitor-sa` in the same namespace.",
      `# Role
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
  namespace: staging
# TODO: add rules

---
# RoleBinding
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: pod-reader-binding
  namespace: staging
# TODO: bind to monitor-sa`,
      `apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
  namespace: staging
rules:
  - apiGroups: [""]
    resources: ["pods"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: pod-reader-binding
  namespace: staging
subjects:
  - kind: ServiceAccount
    name: monitor-sa
    namespace: staging
roleRef:
  kind: Role
  name: pod-reader
  apiGroup: rbac.authorization.k8s.io`
    )
  ]
};

/* ── 3. Helm ─────────────────────────────────────────────────────────────────── */
const TOPIC_HELM = {
  id: "helm",
  title: "Helm",
  courseId: "kubernetes",
  section: "advanced",
  prev: "k8s-security",
  next: "monitoring-logging",
  introduction: `Helm is the package manager for Kubernetes. It bundles all the Kubernetes manifests needed for an application into a Chart — a directory with a standard structure. Charts can be parameterised using a values.yaml file and Go templates, making it trivial to deploy the same application with different configurations across environments. Helm tracks releases in the cluster, allowing atomic upgrades and instant rollbacks.`,
  realWorldAnalogy: {
    title: "App Store Analogy",
    body: `Helm is like an app store for Kubernetes. A Chart is the app package (like an .apk or .ipa file). The values.yaml is like app settings — you customise the app's behaviour without rewriting the code. helm install is like tapping 'Install', and helm rollback is the 'Restore Previous Version' button when an update breaks something.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Helm Chart Structure",
      explanation: "Every Helm chart follows a standard directory layout. The Chart.yaml describes the chart metadata, values.yaml holds default configuration values, and the templates/ directory contains parameterised Kubernetes manifests.",
      code: `myapp/
├── Chart.yaml          # chart metadata (name, version, description)
├── values.yaml         # default configuration values
├── charts/             # chart dependencies (sub-charts)
└── templates/
    ├── deployment.yaml
    ├── service.yaml
    ├── ingress.yaml
    ├── configmap.yaml
    ├── _helpers.tpl    # named template helpers (partials)
    └── NOTES.txt       # shown to user after helm install

# Chart.yaml example
apiVersion: v2
name: myapp
description: A Helm chart for myapp
type: application
version: 0.1.0          # chart version
appVersion: "1.2.3"     # application version`
    },
    {
      step: 2,
      title: "values.yaml and Templates",
      explanation: "Templates use Go template syntax with {{ }} directives. Values from values.yaml are accessed via .Values. This allows the same chart to deploy differently in dev vs production by overriding values.",
      code: `# values.yaml
replicaCount: 2
image:
  repository: myapp
  tag: "1.0"
  pullPolicy: IfNotPresent
service:
  type: ClusterIP
  port: 80
resources:
  limits:
    cpu: 500m
    memory: 512Mi

# templates/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ include "myapp.fullname" . }}
  labels:
    {{- include "myapp.labels" . | nindent 4 }}
spec:
  replicas: {{ .Values.replicaCount }}
  selector:
    matchLabels:
      app: {{ .Chart.Name }}
  template:
    spec:
      containers:
        - name: {{ .Chart.Name }}
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
          imagePullPolicy: {{ .Values.image.pullPolicy }}
          ports:
            - containerPort: {{ .Values.service.port }}`
    },
    {
      step: 3,
      title: "Helm CLI Commands",
      explanation: "Core Helm commands cover the full release lifecycle: search, install, upgrade, rollback, and uninstall. The --set flag overrides individual values on the command line.",
      code: `# Add a Helm repository
helm repo add bitnami https://charts.bitnami.com/bitnami
helm repo update

# Search for charts
helm search repo bitnami/nginx
helm search hub wordpress

# Install a chart (creates a release named 'my-release')
helm install my-release bitnami/nginx

# Install with custom values file
helm install my-release ./myapp -f production-values.yaml

# Override single values on the command line
helm install my-release ./myapp --set replicaCount=3 --set image.tag=2.0

# List all releases
helm list -A

# Upgrade an existing release
helm upgrade my-release ./myapp --set image.tag=2.1

# Roll back to revision 1
helm rollback my-release 1

# View release history
helm history my-release

# Uninstall a release
helm uninstall my-release

# Render templates locally without deploying (for debugging)
helm template my-release ./myapp -f production-values.yaml`
    },
    {
      step: 4,
      title: "Packaging and Sharing Charts",
      explanation: "Charts can be packaged into a .tgz archive and pushed to a chart repository (OCI registry or a classic HTTP repo) for sharing across teams.",
      code: `# Lint chart for errors
helm lint ./myapp

# Package chart into myapp-0.1.0.tgz
helm package ./myapp

# Push to OCI registry (Helm 3.8+)
helm push myapp-0.1.0.tgz oci://registry.example.com/charts

# Pull a chart from OCI registry
helm pull oci://registry.example.com/charts/myapp --version 0.1.0

# Inspect values before installing
helm show values bitnami/postgresql`
    }
  ],
  keyTakeaways: [
    "Helm charts bundle all Kubernetes manifests for an application with parameterisation via values.yaml.",
    "Templates use Go template syntax; .Values gives access to values, .Chart gives chart metadata.",
    "helm install creates a release; helm upgrade updates it; helm rollback reverts to a previous revision.",
    "Use helm lint to validate chart structure before deploying.",
    "Charts can be shared via OCI registries (Docker Hub, ECR, GCR) or classic HTTP chart repositories."
  ],
  practiceQuestions: [
    mcq("helm-q1", "What file in a Helm chart holds default configuration values?",
      ["Chart.yaml", "values.yaml", "config.yaml", "defaults.yaml"],
      1,
      "values.yaml holds the default configuration. It can be overridden with -f <file> or --set key=value at install/upgrade time."
    ),
    mcq("helm-q2", "Which command rolls back a Helm release named 'api' to revision 2?",
      ["helm revert api 2", "helm rollback api 2", "helm undo api --revision=2", "helm restore api 2"],
      1,
      "helm rollback <release-name> <revision> rolls back the named release to the specified revision number."
    ),
    mcq("helm-q3", "What is the purpose of the `_helpers.tpl` file in a Helm chart?",
      ["It holds secret values", "It defines reusable named templates (partials)", "It configures Helm repositories", "It lists chart dependencies"],
      1,
      "_helpers.tpl contains named templates defined with {{- define }} that can be included in other templates using {{ include }}."
    ),
    mcq("helm-q4", "You want to install a chart but preview the generated manifests without applying them. Which command do you use?",
      ["helm install --dry-run", "helm template", "helm preview", "helm render"],
      1,
      "helm template renders the chart templates to stdout without communicating with the Kubernetes API server, making it ideal for previewing manifests."
    ),
    coding("helm-c1",
      "You have a Helm chart called `webapp`. Write the helm commands to: 1) Install it as release `prod-app` using a file `prod-values.yaml`, 2) Upgrade it setting image.tag to `v2.0`, 3) Roll back to revision 1 if the upgrade fails.",
      `# 1. Install
# TODO

# 2. Upgrade with new image tag
# TODO

# 3. Rollback to revision 1
# TODO`,
      `# 1. Install
helm install prod-app ./webapp -f prod-values.yaml

# 2. Upgrade with new image tag
helm upgrade prod-app ./webapp -f prod-values.yaml --set image.tag=v2.0

# 3. Rollback to revision 1
helm rollback prod-app 1`
    )
  ]
};

/* ── 4. Monitoring & Logging ─────────────────────────────────────────────────── */
const TOPIC_MONITORING_LOGGING = {
  id: "monitoring-logging",
  title: "Monitoring & Logging",
  courseId: "kubernetes",
  section: "advanced",
  prev: "helm",
  next: "autoscaling",
  introduction: `Observability in Kubernetes encompasses metrics (Prometheus), dashboards (Grafana), and log aggregation (ELK stack or Loki). Prometheus scrapes metrics from pods via annotations or ServiceMonitor CRDs. Grafana visualises those metrics as dashboards. For logging, Fluentd or Fluent Bit runs as a DaemonSet to collect container logs from every node and ships them to Elasticsearch or Loki.`,
  realWorldAnalogy: {
    title: "Hospital Monitoring Analogy",
    body: `Prometheus is the patient monitoring system — it continuously reads vital signs (metrics) from every patient (pod). Grafana is the doctor's dashboard — it displays those readings in easy-to-understand charts and triggers alerts when values go out of range. Fluentd is the hospital's event logging system — it captures every action taken (logs) and stores them in a searchable archive (Elasticsearch) so staff can audit what happened and when.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Prometheus & ServiceMonitor",
      explanation: "The Prometheus Operator introduces the ServiceMonitor CRD. Instead of editing Prometheus config files, you create ServiceMonitor resources that tell Prometheus which services to scrape.",
      code: `# Install kube-prometheus-stack (Prometheus + Grafana + Alertmanager)
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm install monitoring prometheus-community/kube-prometheus-stack \\
  --namespace monitoring --create-namespace

# ServiceMonitor — tell Prometheus to scrape your app
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: myapp-monitor
  namespace: monitoring
  labels:
    release: monitoring      # must match Prometheus selector label
spec:
  selector:
    matchLabels:
      app: myapp             # match your app's Service label
  endpoints:
    - port: metrics          # named port on the Service
      path: /metrics
      interval: 30s
  namespaceSelector:
    matchNames:
      - production`
    },
    {
      step: 2,
      title: "Expose Application Metrics",
      explanation: "For Prometheus to scrape your app, it must expose a /metrics endpoint. The Service must have a named port that matches the ServiceMonitor. Pod annotations can be used as an alternative to ServiceMonitor.",
      code: `# service-with-metrics.yaml
apiVersion: v1
kind: Service
metadata:
  name: myapp
  namespace: production
  labels:
    app: myapp
spec:
  selector:
    app: myapp
  ports:
    - name: http
      port: 80
      targetPort: 8080
    - name: metrics         # named port for Prometheus scraping
      port: 9090
      targetPort: 9090

# Alternative: pod annotations (without ServiceMonitor)
# Add to pod template metadata:
# annotations:
#   prometheus.io/scrape: "true"
#   prometheus.io/path:   "/metrics"
#   prometheus.io/port:   "9090"`
    },
    {
      step: 3,
      title: "ELK Stack for Log Aggregation",
      explanation: "Fluentd runs as a DaemonSet to collect logs from every node's /var/log/containers directory. It parses and enriches logs then forwards them to Elasticsearch. Kibana provides a search and visualisation UI.",
      code: `# Deploy Fluentd as DaemonSet
apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: fluentd
  namespace: logging
spec:
  selector:
    matchLabels:
      app: fluentd
  template:
    metadata:
      labels:
        app: fluentd
    spec:
      serviceAccountName: fluentd
      tolerations:
        - key: node-role.kubernetes.io/control-plane
          effect: NoSchedule
      containers:
        - name: fluentd
          image: fluent/fluentd-kubernetes-daemonset:v1.16-debian-elasticsearch8-1
          env:
            - name: FLUENT_ELASTICSEARCH_HOST
              value: "elasticsearch.logging.svc.cluster.local"
            - name: FLUENT_ELASTICSEARCH_PORT
              value: "9200"
          volumeMounts:
            - name: varlog
              mountPath: /var/log
            - name: varlibdockercontainers
              mountPath: /var/lib/docker/containers
              readOnly: true
      volumes:
        - name: varlog
          hostPath:
            path: /var/log
        - name: varlibdockercontainers
          hostPath:
            path: /var/lib/docker/containers`
    },
    {
      step: 4,
      title: "Useful Monitoring Commands",
      explanation: "kubectl provides basic monitoring tools. For deeper insights, use Prometheus queries (PromQL) and Grafana dashboards.",
      code: `# Check resource usage (requires metrics-server)
kubectl top nodes
kubectl top pods -n production
kubectl top pods --sort-by=cpu -A

# Install metrics-server
helm install metrics-server metrics-server/metrics-server \\
  --namespace kube-system

# Port-forward to access Grafana locally
kubectl port-forward svc/monitoring-grafana 3000:80 -n monitoring
# Open http://localhost:3000 (default: admin/prom-operator)

# Port-forward to Prometheus
kubectl port-forward svc/monitoring-kube-prometheus-prometheus 9090:9090 -n monitoring

# Useful PromQL queries:
# CPU usage per pod:
# rate(container_cpu_usage_seconds_total{namespace="production"}[5m])
# Memory usage:
# container_memory_working_set_bytes{namespace="production"}`
    }
  ],
  keyTakeaways: [
    "kube-prometheus-stack is the recommended way to deploy Prometheus + Grafana + Alertmanager on Kubernetes.",
    "ServiceMonitor CRD is a declarative way to configure Prometheus scrape targets without editing config files.",
    "Fluentd/Fluent Bit runs as a DaemonSet to ensure logs are collected from every node.",
    "kubectl top requires metrics-server to be installed; it shows real-time CPU and memory usage.",
    "For production, set up Alertmanager rules to get notified via Slack/PagerDuty when metrics exceed thresholds."
  ],
  practiceQuestions: [
    mcq("ml-q1", "What Kubernetes workload type should Fluentd be deployed as?",
      ["Deployment", "StatefulSet", "DaemonSet", "Job"],
      2,
      "Fluentd must run on every node to collect logs from all containers. DaemonSet ensures exactly one pod per node."
    ),
    mcq("ml-q2", "What CRD does the Prometheus Operator use to define scrape targets?",
      ["ScrapeConfig", "ServiceMonitor", "PrometheusTarget", "MetricSource"],
      1,
      "The Prometheus Operator introduces the ServiceMonitor CRD. Creating a ServiceMonitor tells Prometheus which services to scrape without manual config file edits."
    ),
    mcq("ml-q3", "Which kubectl command shows CPU and memory usage per pod?",
      ["kubectl stats pods", "kubectl describe pods", "kubectl top pods", "kubectl metrics pods"],
      2,
      "`kubectl top pods` displays real-time CPU and memory usage for pods. It requires the metrics-server to be installed."
    ),
    mcq("ml-q4", "In the ELK stack, what is Kibana's role?",
      ["Log collection agent", "Log storage and indexing", "Visualisation and search UI", "Log transformation"],
      2,
      "Kibana is the visualisation layer. Elasticsearch stores and indexes logs; Logstash/Fluentd collects them; Kibana provides the search and dashboard UI."
    ),
    coding("ml-c1",
      "Write a ServiceMonitor YAML that tells Prometheus (in namespace `monitoring`, with label `release: prometheus`) to scrape a Service named `api-service` in namespace `apps`. The Service has a port named `metrics` and the scrape interval should be 15s.",
      `apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: api-monitor
  namespace: monitoring
  labels:
    # TODO: add release label
spec:
  # TODO: target api-service in apps namespace
  endpoints:
    # TODO: port and interval`,
      `apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: api-monitor
  namespace: monitoring
  labels:
    release: prometheus
spec:
  selector:
    matchLabels:
      app: api-service
  namespaceSelector:
    matchNames:
      - apps
  endpoints:
    - port: metrics
      interval: 15s`
    )
  ]
};

/* ── 5. Autoscaling ─────────────────────────────────────────────────────────── */
const TOPIC_AUTOSCALING = {
  id: "autoscaling",
  title: "Auto Scaling",
  courseId: "kubernetes",
  section: "advanced",
  prev: "monitoring-logging",
  next: "advanced-scheduling",
  introduction: `Kubernetes provides three levels of autoscaling. Horizontal Pod Autoscaler (HPA) adds or removes pod replicas based on CPU/memory or custom metrics. Vertical Pod Autoscaler (VPA) adjusts CPU and memory requests/limits on existing pods. Cluster Autoscaler adds or removes nodes from the cluster based on pending pods and underutilised nodes. Together they ensure your application scales efficiently in response to real load.`,
  realWorldAnalogy: {
    title: "Restaurant Staffing Analogy",
    body: `HPA is like calling in extra waiters during a dinner rush — more staff (pods) to handle more customers (requests). VPA is like giving each waiter a bigger tray — the same number of staff but each can handle more per trip (more CPU/memory per pod). Cluster Autoscaler is like opening up an additional section of the restaurant — more tables and chairs (nodes) when the existing space is full.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Horizontal Pod Autoscaler (HPA)",
      explanation: "HPA watches CPU or memory usage (via metrics-server) and scales the number of pod replicas up or down to maintain a target utilisation percentage.",
      code: `# Create HPA using kubectl (quick way)
kubectl autoscale deployment myapp \\
  --cpu-percent=70 \\
  --min=2 \\
  --max=10

# HPA YAML with CPU and Memory targets
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: myapp-hpa
  namespace: production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  minReplicas: 2
  maxReplicas: 10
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
          type: Utilization
          averageUtilization: 80

# Check HPA status
kubectl get hpa -n production
kubectl describe hpa myapp-hpa -n production`
    },
    {
      step: 2,
      title: "HPA with Custom Metrics",
      explanation: "HPA can scale on custom metrics (e.g., requests per second) via the Custom Metrics API. This requires installing an adapter like prometheus-adapter.",
      code: `# HPA on custom metric: http_requests_per_second
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: myapp-hpa-custom
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  minReplicas: 2
  maxReplicas: 20
  metrics:
    - type: Pods
      pods:
        metric:
          name: http_requests_per_second
        target:
          type: AverageValue
          averageValue: "100"    # scale when avg RPS per pod > 100

# Install prometheus-adapter for custom metrics
helm install prometheus-adapter prometheus-community/prometheus-adapter \\
  --namespace monitoring`
    },
    {
      step: 3,
      title: "Vertical Pod Autoscaler (VPA)",
      explanation: "VPA automatically adjusts CPU and memory requests/limits based on actual usage history. It has three modes: Off (recommendations only), Initial (applies on pod creation), and Auto (can restart pods to apply changes).",
      code: `# Install VPA
kubectl apply -f https://github.com/kubernetes/autoscaler/releases/latest/download/vertical-pod-autoscaler.yaml

# VPA resource
apiVersion: autoscaling.k8s.io/v1
kind: VerticalPodAutoscaler
metadata:
  name: myapp-vpa
spec:
  targetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  updatePolicy:
    updateMode: "Auto"   # "Off" | "Initial" | "Auto"
  resourcePolicy:
    containerPolicies:
      - containerName: myapp
        minAllowed:
          cpu: 100m
          memory: 128Mi
        maxAllowed:
          cpu: 2
          memory: 2Gi

# View VPA recommendations
kubectl describe vpa myapp-vpa`
    },
    {
      step: 4,
      title: "Cluster Autoscaler",
      explanation: "Cluster Autoscaler (CA) interacts with the cloud provider API to add nodes when pods are Pending due to insufficient resources, and remove underutilised nodes after a cool-down period.",
      code: `# Cluster Autoscaler on AWS EKS (deployed as a Deployment)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cluster-autoscaler
  namespace: kube-system
spec:
  replicas: 1
  selector:
    matchLabels:
      app: cluster-autoscaler
  template:
    metadata:
      labels:
        app: cluster-autoscaler
    spec:
      serviceAccountName: cluster-autoscaler
      containers:
        - name: cluster-autoscaler
          image: registry.k8s.io/autoscaling/cluster-autoscaler:v1.29.0
          command:
            - ./cluster-autoscaler
            - --v=4
            - --stderrthreshold=info
            - --cloud-provider=aws
            - --skip-nodes-with-local-storage=false
            - --expander=least-waste
            - --node-group-auto-discovery=asg:tag=k8s.io/cluster-autoscaler/enabled,k8s.io/cluster-autoscaler/my-cluster
            - --scale-down-utilization-threshold=0.5

# Test: deploy a resource-heavy pod to trigger scale-out
kubectl run inflate --image=nginx --requests=cpu=2 --limits=cpu=2
kubectl get nodes -w   # watch new node appear`
    }
  ],
  keyTakeaways: [
    "HPA scales pod replicas horizontally based on CPU, memory, or custom metrics — requires metrics-server.",
    "VPA adjusts resource requests/limits vertically; Auto mode may restart pods to apply new values.",
    "Cluster Autoscaler adds/removes nodes based on pending pods and node utilisation.",
    "HPA and VPA should not both manage CPU on the same deployment; use VPA in Recommendation mode with HPA.",
    "Always set resource requests on pods — HPA and Cluster Autoscaler both rely on them."
  ],
  practiceQuestions: [
    mcq("as-q1", "Which autoscaler adds new worker nodes to a cluster?",
      ["Horizontal Pod Autoscaler", "Vertical Pod Autoscaler", "Cluster Autoscaler", "Node Autoscaler"],
      2,
      "Cluster Autoscaler communicates with the cloud provider to add nodes when pods are unschedulable due to insufficient resources."
    ),
    mcq("as-q2", "What does HPA use to measure current pod resource utilisation?",
      ["cAdvisor directly", "metrics-server", "Prometheus", "kubelet only"],
      1,
      "HPA reads resource metrics from the metrics-server (or custom metrics API). metrics-server must be installed for CPU/memory-based HPA to work."
    ),
    mcq("as-q3", "In VPA, which updateMode applies recommendations immediately by restarting pods?",
      ["Off", "Initial", "Auto", "Recommend"],
      2,
      "updateMode: Auto allows VPA to evict and restart pods to apply updated resource requests. Initial applies recommendations only at pod creation time."
    ),
    mcq("as-q4", "You have an HPA set to minReplicas: 2, maxReplicas: 10, target CPU: 50%. Current CPU is 10%. What will HPA do?",
      ["Scale down to 0 replicas", "Scale down toward minReplicas (2)", "Keep current replica count", "Scale up to 10 replicas"],
      1,
      "HPA will scale down replicas since CPU is well below the 50% target, but it will never go below minReplicas (2)."
    ),
    coding("as-c1",
      "Write an HPA YAML for a Deployment named `checkout` in namespace `ecommerce`. Scale between 3 and 15 replicas, targeting 60% CPU utilisation.",
      `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: checkout-hpa
  namespace: ecommerce
spec:
  # TODO: target the checkout Deployment
  # TODO: set min 3, max 15
  # TODO: CPU target 60%`,
      `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: checkout-hpa
  namespace: ecommerce
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: checkout
  minReplicas: 3
  maxReplicas: 15
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 60`
    )
  ]
};

/* ── 6. Advanced Scheduling ──────────────────────────────────────────────────── */
const TOPIC_ADVANCED_SCHEDULING = {
  id: "advanced-scheduling",
  title: "Advanced Scheduling",
  courseId: "kubernetes",
  section: "advanced",
  prev: "autoscaling",
  next: "cicd-kubernetes",
  introduction: `Kubernetes scheduling determines which node a Pod runs on. Beyond the default scheduler, you can influence placement with nodeSelector (simple label matching), nodeAffinity (rich expressions with required and preferred rules), podAffinity/podAntiAffinity (co-locate or spread Pods relative to other Pods), and taints and tolerations (mark nodes as off-limits unless Pods explicitly opt in). Together these mechanisms let you implement topology spread, dedicated node pools, GPU node selection, and high-availability spread across zones.`,
  realWorldAnalogy: {
    title: "Office Desk Assignment",
    body: `nodeSelector is like saying "I must sit in the Building A wing" — a hard requirement. nodeAffinity preferred rules are like "I'd prefer to sit near the window but will accept any desk." podAntiAffinity is like a team policy "no two members of the same team should sit in the same room, to avoid a single fire drill evacuating the whole team." Taints are like reserved desks with a 'DO NOT SIT' sign — only people with a matching visitor badge (toleration) may use them. A node tainted for GPU work means only GPU-needing Pods tolerate and land on those expensive nodes.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "nodeSelector — Simple Node Matching",
      explanation: "nodeSelector is the simplest way to constrain a Pod to nodes with a specific label. The Pod only schedules on nodes that have all listed labels.",
      code: `# Label a node
kubectl label node worker-node-1 disktype=ssd environment=production

# Pod with nodeSelector
apiVersion: v1
kind: Pod
metadata:
  name: ssd-pod
spec:
  nodeSelector:
    disktype: ssd          # must run on nodes labelled disktype=ssd
    environment: production
  containers:
    - name: app
      image: my-app:1.0

# List node labels
kubectl get nodes --show-labels
kubectl label node worker-node-1 disktype-    # remove label`
    },
    {
      step: 2,
      title: "nodeAffinity — Required and Preferred Rules",
      explanation: "nodeAffinity gives rich expression support. requiredDuringSchedulingIgnoredDuringExecution is a hard constraint; preferredDuringSchedulingIgnoredDuringExecution is a soft preference with a weight.",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: affinity-pod
spec:
  affinity:
    nodeAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        nodeSelectorTerms:
          - matchExpressions:
              - key: kubernetes.io/arch
                operator: In
                values: ["amd64"]         # MUST run on amd64 nodes
              - key: node-role
                operator: NotIn
                values: ["gpu"]           # must NOT be a GPU node
      preferredDuringSchedulingIgnoredDuringExecution:
        - weight: 80
          preference:
            matchExpressions:
              - key: topology.kubernetes.io/zone
                operator: In
                values: ["us-east-1a"]    # prefer zone us-east-1a
        - weight: 20
          preference:
            matchExpressions:
              - key: disktype
                operator: In
                values: ["ssd"]           # prefer SSD nodes
  containers:
    - name: app
      image: my-app:1.0`
    },
    {
      step: 3,
      title: "podAntiAffinity — Spread Across Nodes/Zones",
      explanation: "podAntiAffinity prevents Pods with matching labels from co-locating on the same node or zone — essential for high-availability deployments.",
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: ha-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: ha-app
  template:
    metadata:
      labels:
        app: ha-app
    spec:
      affinity:
        podAntiAffinity:
          requiredDuringSchedulingIgnoredDuringExecution:
            - labelSelector:
                matchLabels:
                  app: ha-app             # anti-affinity with other ha-app pods
              topologyKey: kubernetes.io/hostname  # on different nodes
          preferredDuringSchedulingIgnoredDuringExecution:
            - weight: 100
              podAffinityTerm:
                labelSelector:
                  matchLabels:
                    app: ha-app
                topologyKey: topology.kubernetes.io/zone  # prefer different zones
      containers:
        - name: app
          image: my-app:1.0`
    },
    {
      step: 4,
      title: "Taints and Tolerations",
      explanation: "Taints mark nodes as preferring or requiring that certain Pods not run on them. Tolerations on Pods allow them to be scheduled onto tainted nodes. Effects: NoSchedule (won't schedule), PreferNoSchedule (soft), NoExecute (evict existing Pods).",
      code: `# Taint a node — only GPU workloads should land here
kubectl taint nodes gpu-node-1 gpu=true:NoSchedule

# Taint with NoExecute (evicts existing non-tolerating pods immediately)
kubectl taint nodes maintenance-node maintenance=true:NoExecute

# Remove a taint
kubectl taint nodes gpu-node-1 gpu=true:NoSchedule-

# Pod with toleration — can schedule on the GPU node
apiVersion: v1
kind: Pod
metadata:
  name: gpu-workload
spec:
  tolerations:
    - key: "gpu"
      operator: "Equal"
      value: "true"
      effect: "NoSchedule"
  nodeSelector:
    gpu: "true"             # also use nodeSelector to prefer GPU nodes
  containers:
    - name: trainer
      image: tensorflow/tensorflow:2.14.0-gpu
      resources:
        limits:
          nvidia.com/gpu: 1

# Check existing taints on all nodes
kubectl get nodes -o custom-columns=NAME:.metadata.name,TAINTS:.spec.taints`
    }
  ],
  keyTakeaways: [
    "nodeSelector is a simple hard constraint — Pod only schedules on nodes with all specified labels.",
    "nodeAffinity.required is a hard rule; nodeAffinity.preferred is a weighted soft hint — both use matchExpressions.",
    "podAntiAffinity with topologyKey=kubernetes.io/hostname spreads replicas across nodes for HA.",
    "Taints mark nodes; tolerations on Pods allow them to land on tainted nodes.",
    "NoSchedule prevents new scheduling; NoExecute additionally evicts running Pods that don't tolerate the taint.",
    "Control plane nodes have a taint by default — worker Pods need a toleration or they won't land there."
  ],
  practiceQuestions: [
    mcq("sched-q1", "What is the difference between nodeSelector and nodeAffinity?",
      ["nodeSelector is deprecated", "nodeAffinity supports rich expressions (In, NotIn, Exists) and soft preferences; nodeSelector only supports exact label matches", "nodeAffinity only works with taints", "They are identical"],
      1,
      "nodeSelector is simple key=value matching and is a hard requirement. nodeAffinity supports operators like In, NotIn, Exists, Gt, Lt and separates required (hard) from preferred (soft) rules."
    ),
    mcq("sched-q2", "A node has taint 'env=prod:NoSchedule'. A Pod without a matching toleration will:",
      ["Run on the node", "Not be scheduled on the node", "Be evicted from the node after 5 minutes", "Run but with reduced resources"],
      1,
      "NoSchedule taint prevents the scheduler from placing new Pods on the node unless they have a matching toleration. Existing Pods are not evicted."
    ),
    mcq("sched-q3", "To ensure 3 replicas of a Deployment never run on the same node, use:",
      ["nodeSelector", "nodeAffinity required rules", "podAntiAffinity with topologyKey: kubernetes.io/hostname", "Taints on every node"],
      2,
      "podAntiAffinity with topologyKey: kubernetes.io/hostname required rule ensures no two Pods of the same Deployment share a node."
    ),
    coding("sched-c1",
      "Write a Pod spec that: (1) requires the node to have label 'zone=us-east' using nodeAffinity required rules, (2) tolerates a taint 'dedicated=ml:NoSchedule'.",
      `apiVersion: v1
kind: Pod
metadata:
  name: ml-pod
spec:
  # TODO: affinity with required nodeAffinity for zone=us-east
  # TODO: tolerations for dedicated=ml:NoSchedule
  containers:
    - name: trainer
      image: ml-job:1.0`,
      `apiVersion: v1
kind: Pod
metadata:
  name: ml-pod
spec:
  affinity:
    nodeAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        nodeSelectorTerms:
          - matchExpressions:
              - key: zone
                operator: In
                values: ["us-east"]
  tolerations:
    - key: "dedicated"
      operator: "Equal"
      value: "ml"
      effect: "NoSchedule"
  containers:
    - name: trainer
      image: ml-job:1.0`
    )
  ]
};

/* ── 7. CI/CD with Kubernetes ────────────────────────────────────────────────── */
const TOPIC_CICD_KUBERNETES = {
  id: "cicd-kubernetes",
  title: "CI/CD with Kubernetes",
  courseId: "kubernetes",
  section: "advanced",
  prev: "advanced-scheduling",
  next: "service-mesh",
  introduction: `Deploying to Kubernetes in a CI/CD pipeline means automating the build-push-deploy cycle. GitHub Actions can build Docker images, push them to a registry, and apply updated Kubernetes manifests. For GitOps — where Git is the single source of truth for cluster state — ArgoCD continuously watches a Git repository and reconciles the live cluster state to match. This eliminates manual kubectl apply commands and provides automatic drift detection, rollback via Git revert, and full audit history through Git commits.`,
  realWorldAnalogy: {
    title: "Automated Factory Assembly Line",
    body: `GitHub Actions is like the factory's production line — when an engineer commits a blueprint change (code push), the line automatically fabricates the part (builds Docker image), quality-checks it (runs tests), and ships it to the warehouse (pushes to registry). ArgoCD is like the warehouse robot that continuously compares the current inventory (live cluster state) to the approved order list (Git manifests). If there is a discrepancy — someone moved stock manually — the robot automatically corrects it back to match the official list. GitOps means the Git repo is the canonical "what should exist," and ArgoCD enforces that reality.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "GitHub Actions Workflow for Kubernetes",
      explanation: "A GitHub Actions workflow builds, pushes, and deploys on every push to main. The deploy step uses kubectl with a kubeconfig stored as a GitHub secret.",
      code: `# .github/workflows/deploy.yml
name: Build and Deploy to Kubernetes

on:
  push:
    branches: [main]

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: \${{ github.repository }}

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Log in to Container Registry
        uses: docker/login-action@v3
        with:
          registry: \${{ env.REGISTRY }}
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}

      - name: Build and Push Docker Image
        uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: \${{ env.REGISTRY }}/\${{ env.IMAGE_NAME }}:\${{ github.sha }}

      - name: Deploy to Kubernetes
        uses: azure/k8s-deploy@v4
        with:
          namespace: production
          manifests: |
            k8s/deployment.yaml
            k8s/service.yaml
          images: \${{ env.REGISTRY }}/\${{ env.IMAGE_NAME }}:\${{ github.sha }}`
    },
    {
      step: 2,
      title: "Updating Image Tag with kubectl",
      explanation: "The simplest deployment step in CI is to update the container image tag in the running Deployment using kubectl set image.",
      code: `# In a GitHub Actions step (or any CI runner):

# Option 1: kubectl set image (inline, no manifest file needed)
- name: Update Deployment Image
  run: |
    echo "\${{ secrets.KUBECONFIG }}" | base64 -d > kubeconfig.yaml
    export KUBECONFIG=kubeconfig.yaml
    kubectl set image deployment/myapp \\
      myapp=ghcr.io/myorg/myapp:\${{ github.sha }} \\
      -n production
    kubectl rollout status deployment/myapp -n production

# Option 2: Update image tag in manifest then apply
- name: Deploy via manifest
  run: |
    sed -i "s|IMAGE_TAG|\${{ github.sha }}|g" k8s/deployment.yaml
    kubectl apply -f k8s/deployment.yaml -n production
    kubectl rollout status deployment/myapp -n production --timeout=5m`
    },
    {
      step: 3,
      title: "ArgoCD Application YAML",
      explanation: "ArgoCD watches a Git repo path and continuously syncs the cluster to match. An Application CRD declares the source repo, target namespace, and sync policy.",
      code: `# argocd-app.yaml — deploy from Git
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: myapp
  namespace: argocd            # ArgoCD itself lives in argocd namespace
spec:
  project: default
  source:
    repoURL: https://github.com/myorg/myapp-gitops
    targetRevision: HEAD       # track main branch
    path: k8s/production       # directory with manifests
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  syncPolicy:
    automated:
      prune: true              # delete resources removed from Git
      selfHeal: true           # revert manual changes in cluster
    syncOptions:
      - CreateNamespace=true

# Install ArgoCD
kubectl create namespace argocd
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml

# Access ArgoCD UI
kubectl port-forward svc/argocd-server -n argocd 8080:443

# Get initial admin password
kubectl -n argocd get secret argocd-initial-admin-secret \\
  -o jsonpath="{.data.password}" | base64 -d`
    },
    {
      step: 4,
      title: "GitOps Workflow with ArgoCD",
      explanation: "The GitOps flow: developer pushes code → CI builds and pushes image → CI updates the image tag in the GitOps repo → ArgoCD detects the change and syncs the cluster automatically.",
      code: `# GitOps promotion workflow:

# Step 1: Developer pushes feature branch and merges PR to main
# CI pipeline runs → builds image → tags it with git SHA

# Step 2: CI updates the GitOps repo (image tag update)
- name: Update GitOps repo image tag
  run: |
    git clone https://\${{ secrets.GITOPS_TOKEN }}@github.com/myorg/myapp-gitops
    cd myapp-gitops
    # Update image tag in kustomization or values.yaml
    sed -i "s|tag: .*|tag: \${{ github.sha }}|" k8s/production/values.yaml
    git config user.email "ci@myorg.com"
    git config user.name "CI Bot"
    git commit -am "ci: update myapp image to \${{ github.sha }}"
    git push

# Step 3: ArgoCD detects the commit (polls every 3 min or via webhook)
# and automatically applies the updated manifests to the cluster

# Manual ArgoCD CLI operations
argocd app sync myapp          # force immediate sync
argocd app get myapp           # check app health and sync status
argocd app history myapp       # view deployment history
argocd app rollback myapp 5    # rollback to revision 5`
    }
  ],
  keyTakeaways: [
    "GitHub Actions automates build → push → deploy; store kubeconfig in encrypted GitHub secrets.",
    "kubectl set image deployment/<name> <container>=<image>:<tag> is the quickest CI deployment command.",
    "ArgoCD Application CRD declares source repo, path, and destination cluster/namespace.",
    "syncPolicy.automated with selfHeal:true reverts any manual cluster changes back to Git state.",
    "GitOps separates the app repo (code + Dockerfile) from the GitOps repo (manifests/values).",
    "Use kubectl rollout status --timeout to fail the CI job if the deployment does not become healthy."
  ],
  practiceQuestions: [
    mcq("cicd-q1", "In GitOps, what is the single source of truth for the desired cluster state?",
      ["The running Deployment in the cluster", "A Git repository containing manifests", "The ArgoCD database", "Helm release history"],
      1,
      "GitOps defines Git as the single source of truth. The desired state (manifests, values) lives in Git, and a controller like ArgoCD continuously reconciles the live cluster to match."
    ),
    mcq("cicd-q2", "What does ArgoCD's syncPolicy.automated.selfHeal: true do?",
      ["Fixes broken containers automatically", "Reverts manual changes made directly to the cluster back to the Git state", "Restarts failed pods", "Updates the Git repo from the cluster state"],
      1,
      "selfHeal: true means ArgoCD continuously compares live state to desired state and automatically reverts any drift (manual kubectl edits, etc.) back to what Git says."
    ),
    mcq("cicd-q3", "Which kubectl command updates a running Deployment's container image without editing YAML files?",
      ["kubectl patch deployment", "kubectl edit deployment", "kubectl set image deployment/<name> <container>=<image>:<tag>", "kubectl apply --image"],
      2,
      "kubectl set image deployment/<name> <container>=<image>:<tag> is the imperative command to update an image in a running Deployment. It triggers a rolling update."
    ),
    coding("cicd-c1",
      "Write an ArgoCD Application YAML named 'backend-app' in namespace 'argocd' that: syncs from repo 'https://github.com/myorg/backend-gitops', path 'manifests/staging', branch HEAD, deploys to namespace 'staging', with automated sync, prune enabled, and selfHeal enabled.",
      `apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: backend-app
  namespace: argocd
spec:
  # TODO: source, destination, syncPolicy`,
      `apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: backend-app
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/myorg/backend-gitops
    targetRevision: HEAD
    path: manifests/staging
  destination:
    server: https://kubernetes.default.svc
    namespace: staging
  syncPolicy:
    automated:
      prune: true
      selfHeal: true
    syncOptions:
      - CreateNamespace=true`
    )
  ]
};

/* ── 8. Service Mesh ─────────────────────────────────────────────────────────── */
const TOPIC_SERVICE_MESH = {
  id: "service-mesh",
  title: "Service Mesh with Istio",
  courseId: "kubernetes",
  section: "advanced",
  prev: "cicd-kubernetes",
  next: "operators-crds",
  introduction: `A service mesh adds a layer of infrastructure between microservices to handle cross-cutting concerns: traffic management, mutual TLS (mTLS), observability, and policy enforcement — without changing application code. Istio is the most popular service mesh. It injects an Envoy sidecar proxy into every Pod. Traffic flows through these sidecars, giving Istio control over routing (VirtualService), load balancing (DestinationRule), canary deployments, circuit breaking, and automatic mTLS encryption between services. Kiali provides a topology graph and observability UI for the mesh.`,
  realWorldAnalogy: {
    title: "Airport Air Traffic Control",
    body: `Without a service mesh, microservices communicate like cars driving themselves on open roads — each car (service) must handle its own navigation, toll payments, and breakdown recovery. Istio is like an airport's Air Traffic Control system. Every plane (Pod) gets a co-pilot (Envoy sidecar) that talks to ATC (Istio control plane). ATC can reroute 10% of flights (canary routing), require all planes to use encrypted transponders (mTLS), and give the operations team a radar screen (Kiali) showing every flight path, delay, and anomaly in real time.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Install Istio and Enable Sidecar Injection",
      explanation: "Istio installs via istioctl. Label namespaces for automatic sidecar injection so every new Pod gets an Envoy proxy injected automatically.",
      code: `# Install Istio (demo profile includes all core components)
istioctl install --set profile=demo -y

# Verify Istio components are running
kubectl get pods -n istio-system

# Enable automatic sidecar injection in a namespace
kubectl label namespace production istio-injection=enabled

# Verify injection label
kubectl get namespace production --show-labels

# After labelling, restart existing Deployments so sidecars are injected
kubectl rollout restart deployment -n production

# Check that pods now have 2/2 containers (app + envoy sidecar)
kubectl get pods -n production`
    },
    {
      step: 2,
      title: "VirtualService — Traffic Routing",
      explanation: "A VirtualService defines routing rules for traffic to a service. It can route by weights (canary), headers, URI, or source labels. It operates on the sidecar proxies.",
      code: `# VirtualService for canary deployment: 90% to v1, 10% to v2
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: reviews-vs
  namespace: production
spec:
  hosts:
    - reviews                # the Kubernetes Service name
  http:
    - match:
        - headers:
            x-canary:
              exact: "true"  # route canary header users to v2
      route:
        - destination:
            host: reviews
            subset: v2
    - route:                 # default: 90% v1, 10% v2
        - destination:
            host: reviews
            subset: v1
          weight: 90
        - destination:
            host: reviews
            subset: v2
          weight: 10`
    },
    {
      step: 3,
      title: "DestinationRule — Subsets and Load Balancing",
      explanation: "A DestinationRule defines named subsets (v1, v2) mapped to pod label selectors, and configures load balancing policy, connection pools, and outlier detection per subset.",
      code: `# DestinationRule — define v1 and v2 subsets + circuit breaker
apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: reviews-dr
  namespace: production
spec:
  host: reviews
  trafficPolicy:
    loadBalancer:
      simple: LEAST_CONN        # global load balancing policy
    connectionPool:
      tcp:
        maxConnections: 100
    outlierDetection:
      consecutive5xxErrors: 5   # circuit-break after 5 errors
      interval: 30s
      baseEjectionTime: 30s
  subsets:
    - name: v1
      labels:
        version: v1             # matches pods with label version=v1
    - name: v2
      labels:
        version: v2
      trafficPolicy:
        loadBalancer:
          simple: ROUND_ROBIN   # override for v2 subset`
    },
    {
      step: 4,
      title: "mTLS and Kiali Observability",
      explanation: "Istio enables mutual TLS between services automatically in STRICT mode. Kiali provides a service graph showing traffic flow, error rates, and latencies across the mesh.",
      code: `# Enable STRICT mTLS for all services in a namespace
apiVersion: security.istio.io/v1beta1
kind: PeerAuthentication
metadata:
  name: default
  namespace: production
spec:
  mtls:
    mode: STRICT              # reject all non-mTLS traffic

# Verify mTLS is working
istioctl authn tls-check pod-name.production reviews.production.svc.cluster.local

# Install Kiali (bundled with Istio demo profile)
# Access Kiali dashboard
kubectl port-forward svc/kiali -n istio-system 20001:20001
# Open http://localhost:20001

# Useful istioctl commands
istioctl proxy-status                          # check sidecar sync status
istioctl analyze -n production                 # detect misconfigurations
istioctl proxy-config routes pod-name.production  # dump routing table`
    }
  ],
  keyTakeaways: [
    "Istio injects an Envoy sidecar into every Pod; all traffic flows through sidecars giving Istio full observability and control.",
    "VirtualService defines routing rules (weights, header matching, URI matching) independent of Deployment replicas.",
    "DestinationRule defines named subsets mapped to pod labels and configures connection pools and circuit breaking.",
    "PeerAuthentication with mode:STRICT enforces mutual TLS — all service-to-service traffic is encrypted automatically.",
    "Kiali provides a real-time service topology graph showing traffic rates, error rates, and latency.",
    "Canary deployments with Istio are done via VirtualService weights, not by changing Deployment replica counts."
  ],
  practiceQuestions: [
    mcq("mesh-q1", "What is the role of the Envoy sidecar proxy in Istio?",
      ["It replaces kube-proxy", "It intercepts all Pod traffic and enforces Istio routing and policy rules", "It runs the Istio control plane", "It provides DNS resolution"],
      1,
      "Istio injects an Envoy proxy as a sidecar container into each Pod. All inbound and outbound traffic is intercepted by this sidecar, which implements routing rules, mTLS, telemetry collection, and policy enforcement."
    ),
    mcq("mesh-q2", "In Istio, which resource maps named subsets (v1, v2) to pod label selectors?",
      ["VirtualService", "Gateway", "DestinationRule", "ServiceEntry"],
      2,
      "DestinationRule defines subsets by mapping names like 'v1' and 'v2' to pod label selectors. VirtualService references these subset names in its routing rules."
    ),
    mcq("mesh-q3", "A VirtualService with weight 90 to v1 and weight 10 to v2 implements which deployment strategy?",
      ["Blue/Green deployment", "Canary deployment", "Rolling update", "A/B testing by user ID"],
      1,
      "Sending a small percentage (10%) of traffic to a new version (v2) while the majority goes to the stable version (v1) is the canary deployment pattern."
    ),
    coding("mesh-c1",
      "Write a VirtualService YAML for service 'payment' in namespace 'production' that routes 80% of traffic to subset 'stable' and 20% to subset 'canary'.",
      `apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: payment-vs
  namespace: production
spec:
  hosts:
    - payment
  http:
    # TODO: weighted routing 80% stable, 20% canary`,
      `apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: payment-vs
  namespace: production
spec:
  hosts:
    - payment
  http:
    - route:
        - destination:
            host: payment
            subset: stable
          weight: 80
        - destination:
            host: payment
            subset: canary
          weight: 20`
    )
  ]
};

/* ── 9. Operators & CRDs ─────────────────────────────────────────────────────── */
const TOPIC_OPERATORS_CRDS = {
  id: "operators-crds",
  title: "Operators & Custom Resource Definitions",
  courseId: "kubernetes",
  section: "advanced",
  prev: "service-mesh",
  next: "security-advanced",
  introduction: `Kubernetes is extensible. Custom Resource Definitions (CRDs) let you add new API types to Kubernetes — for example a Database, a Kafka cluster, or a CertificateRequest — with full kubectl support. An Operator is a controller that watches CRs of a custom type and reconciles real-world state to match the desired state expressed in the CR. This is how projects like cert-manager, PostgreSQL Operator, and Prometheus Operator automate complex stateful applications. The Operator SDK provides scaffolding to build operators in Go, Ansible, or Helm.`,
  realWorldAnalogy: {
    title: "Hiring a Specialist Manager",
    body: `Kubernetes built-in controllers (Deployment controller, ReplicaSet controller) are like HR's standard hiring managers — they know exactly how to manage generic workers (Pods). A CRD is like creating a new job title that Kubernetes has never seen before: "Database Cluster." An Operator is like hiring a specialist database manager who knows the entire lifecycle of that database — initial provisioning, configuration, backup schedules, failover, schema upgrades — and handles it automatically when you hand them a job description (a CR YAML). You just say "I need a 3-node Postgres cluster with these settings" and the Operator figures out all the steps.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating a Custom Resource Definition (CRD)",
      explanation: "A CRD registers a new API type in Kubernetes. Once created, you can create instances of that type (Custom Resources) just like built-in types.",
      code: `# database-crd.yaml
apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: databases.myorg.io     # must be <plural>.<group>
spec:
  group: myorg.io
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              required: ["engine", "replicas"]
              properties:
                engine:
                  type: string
                  enum: ["postgres", "mysql"]
                replicas:
                  type: integer
                  minimum: 1
                  maximum: 5
                storageGB:
                  type: integer
  scope: Namespaced
  names:
    plural: databases
    singular: database
    kind: Database
    shortNames: ["db"]

kubectl apply -f database-crd.yaml
kubectl get crd databases.myorg.io`
    },
    {
      step: 2,
      title: "Creating a Custom Resource (CR)",
      explanation: "After the CRD is registered, create instances using the new API type. These are Custom Resources — they are validated against the CRD's OpenAPI schema.",
      code: `# my-database-cr.yaml
apiVersion: myorg.io/v1
kind: Database
metadata:
  name: production-db
  namespace: production
spec:
  engine: postgres
  replicas: 3
  storageGB: 100

kubectl apply -f my-database-cr.yaml
kubectl get databases -n production
kubectl describe database production-db -n production

# The CR is just stored in etcd — nothing happens yet
# An Operator controller must be running to act on it`
    },
    {
      step: 3,
      title: "Operator Reconcile Loop",
      explanation: "An Operator is a Kubernetes controller that watches CRs and reconciles cluster state. The reconcile loop: observe current state → compare to desired state → take action → repeat.",
      code: `// Simplified Go operator reconcile function (using controller-runtime)
// This runs every time a Database CR is created/updated/deleted

func (r *DatabaseReconciler) Reconcile(ctx context.Context, req ctrl.Request) (ctrl.Result, error) {
  // 1. Fetch the Database CR
  db := &myorgv1.Database{}
  if err := r.Get(ctx, req.NamespacedName, db); err != nil {
    return ctrl.Result{}, client.IgnoreNotFound(err)
  }

  // 2. Check if the StatefulSet already exists
  sts := &appsv1.StatefulSet{}
  err := r.Get(ctx, types.NamespacedName{Name: db.Name, Namespace: db.Namespace}, sts)

  if errors.IsNotFound(err) {
    // 3a. StatefulSet doesn't exist — create it
    newSts := r.buildStatefulSet(db)
    return ctrl.Result{}, r.Create(ctx, newSts)
  }

  // 3b. StatefulSet exists — reconcile replicas
  if *sts.Spec.Replicas != int32(db.Spec.Replicas) {
    sts.Spec.Replicas = pointer.Int32(int32(db.Spec.Replicas))
    return ctrl.Result{}, r.Update(ctx, sts)
  }

  return ctrl.Result{RequeueAfter: 30 * time.Second}, nil
}`
    },
    {
      step: 4,
      title: "Operator SDK Scaffold",
      explanation: "The Operator SDK CLI scaffolds a complete operator project in Go, sets up the controller, CRD types, and RBAC rules. You fill in the Reconcile function.",
      code: `# Install Operator SDK CLI
# https://sdk.operatorframework.io/docs/installation/

# Create a new operator project
operator-sdk init --domain myorg.io --repo github.com/myorg/database-operator

# Generate API types and controller scaffold
operator-sdk create api \\
  --group myorg \\
  --version v1 \\
  --kind Database \\
  --resource --controller

# Project structure created:
# api/v1/database_types.go      — CR type definition (spec, status structs)
# controllers/database_controller.go  — Reconcile function (fill this in)
# config/crd/                   — Generated CRD YAML
# config/rbac/                  — Generated RBAC manifests

# Build and deploy operator
make generate    # generate DeepCopy methods
make manifests   # generate CRD and RBAC YAMLs
make docker-build IMG=myregistry/database-operator:v0.1.0
make deploy IMG=myregistry/database-operator:v0.1.0`
    }
  ],
  keyTakeaways: [
    "CRDs extend the Kubernetes API — once created, kubectl treats custom types like built-in ones (get, describe, watch).",
    "CRD spec.schema uses OpenAPI v3 for validation — required fields, enums, min/max ensure CR correctness.",
    "An Operator is a controller that watches CRs and reconciles real infrastructure to match the desired spec.",
    "The reconcile loop is the core pattern: fetch CR → compare current vs desired → take action → requeue.",
    "Operator SDK scaffolds a complete Go project with types, controller, CRD YAML, and RBAC in one command.",
    "Popular operators: cert-manager (TLS certificates), Prometheus Operator (monitoring), CloudNativePG (Postgres)."
  ],
  practiceQuestions: [
    mcq("op-q1", "What is the relationship between a CRD and a Custom Resource (CR)?",
      ["CRD is an instance; CR is the type definition", "CRD defines the type (schema); CR is an instance of that type", "They are the same thing", "CRD is only used by the Operator SDK"],
      1,
      "A CRD (CustomResourceDefinition) registers a new API type with its schema. A CR (Custom Resource) is an instance of that type — like how Deployment is the type and a specific deployment YAML is an instance."
    ),
    mcq("op-q2", "What is the core pattern an Operator controller follows?",
      ["Subscribe to events and run jobs", "Reconcile loop: observe current state, compare to desired, take corrective action", "Poll the cloud API every minute", "Read CRs and write to a database"],
      1,
      "The reconcile loop is the fundamental pattern: fetch the CR, observe current cluster state, compare to the desired state expressed in the CR, take actions to close the gap, and requeue for future checks."
    ),
    mcq("op-q3", "Where does Kubernetes store Custom Resource instances?",
      ["In a separate CRD database", "In etcd, alongside all other Kubernetes objects", "In the Operator's local storage", "In ConfigMaps"],
      1,
      "Custom Resources are stored in etcd just like Pods, Deployments, and all other Kubernetes objects. They are first-class Kubernetes objects."
    ),
    coding("op-c1",
      "Write a CRD YAML for a type 'CacheCluster' in group 'cache.myorg.io', version v1, namespaced scope. The spec must have required field 'nodes' (integer, min 1, max 10) and optional 'memoryGB' (integer). Short name: 'cc'.",
      `apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: # TODO: <plural>.<group>
spec:
  group: cache.myorg.io
  # TODO: versions, scope, names, schema`,
      `apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: cacheclusters.cache.myorg.io
spec:
  group: cache.myorg.io
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              required: ["nodes"]
              properties:
                nodes:
                  type: integer
                  minimum: 1
                  maximum: 10
                memoryGB:
                  type: integer
  scope: Namespaced
  names:
    plural: cacheclusters
    singular: cachecluster
    kind: CacheCluster
    shortNames: ["cc"]`
    )
  ]
};

/* ── 10. Advanced Security ───────────────────────────────────────────────────── */
const TOPIC_SECURITY_ADVANCED = {
  id: "security-advanced",
  title: "Advanced Kubernetes Security",
  courseId: "kubernetes",
  section: "advanced",
  prev: "operators-crds",
  next: "backup-disaster-recovery",
  introduction: `Beyond RBAC and securityContext, production Kubernetes clusters need supply chain security (scanning images for CVEs), admission control (validating and mutating requests before they reach etcd), policy enforcement (Open Policy Agent / Gatekeeper ensuring governance rules), and runtime threat detection (Falco alerting on suspicious syscalls). These tools form a defence-in-depth security posture covering the entire workload lifecycle: build time, deploy time, and runtime.`,
  realWorldAnalogy: {
    title: "Airport Security Layers",
    body: `Trivy scanning images is like checking every passenger's bag at the check-in desk before they even reach the gate — catching dangerous items (CVEs) early before they enter the terminal (cluster). ValidatingWebhookConfiguration is the gate agent who checks your boarding pass format is valid before you board — rejecting malformed manifests before they reach etcd. OPA/Gatekeeper is the customs officer applying country-specific policies: "All passengers must have a return ticket (all Pods must have resource limits)." Falco is the air marshal on board — monitoring behaviour in real time and alerting when someone tries to open the cockpit door (a process in a container tries to access /etc/passwd).`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Trivy Image Scanning",
      explanation: "Trivy scans container images for known CVEs (Common Vulnerabilities and Exposures) in OS packages and language dependencies. Integrate it in CI to block deployment of vulnerable images.",
      code: `# Install Trivy
brew install aquasecurity/trivy/trivy    # macOS
# or: apt install trivy                  # Debian/Ubuntu

# Scan a local image
trivy image nginx:1.24.0

# Scan with severity filter (fail CI on CRITICAL)
trivy image --severity CRITICAL --exit-code 1 myapp:latest

# Scan in CI (GitHub Actions)
- name: Run Trivy vulnerability scanner
  uses: aquasecurity/trivy-action@master
  with:
    image-ref: myapp:\${{ github.sha }}
    format: sarif
    output: trivy-results.sarif
    severity: CRITICAL,HIGH
    exit-code: 1            # fail the pipeline on HIGH/CRITICAL CVEs

# Scan Kubernetes manifests for misconfigurations
trivy config ./k8s/
trivy k8s --report=summary cluster`
    },
    {
      step: 2,
      title: "ValidatingWebhookConfiguration",
      explanation: "Admission webhooks intercept API server requests before they are persisted. A ValidatingWebhook can reject requests that violate policies (e.g., missing resource limits).",
      code: `# ValidatingWebhookConfiguration — reject pods without resource limits
apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingWebhookConfiguration
metadata:
  name: require-resource-limits
webhooks:
  - name: require-limits.myorg.io
    admissionReviewVersions: ["v1"]
    sideEffects: None
    rules:
      - apiGroups: [""]
        apiVersions: ["v1"]
        operations: ["CREATE", "UPDATE"]
        resources: ["pods"]
    clientConfig:
      service:
        name: admission-webhook-svc   # your webhook server Service
        namespace: webhook-system
        path: /validate
      caBundle: <base64-encoded-CA-cert>
    failurePolicy: Fail              # reject if webhook is unreachable
    namespaceSelector:
      matchLabels:
        validate-resources: "true"   # only validate labelled namespaces`
    },
    {
      step: 3,
      title: "OPA Gatekeeper ConstraintTemplate",
      explanation: "OPA Gatekeeper implements admission control via Rego policies. A ConstraintTemplate defines the policy logic; a Constraint activates it with parameters.",
      code: `# Install Gatekeeper
kubectl apply -f https://raw.githubusercontent.com/open-policy-agent/gatekeeper/release-3.14/deploy/gatekeeper.yaml

# ConstraintTemplate — require all pods to have resource limits
apiVersion: templates.gatekeeper.sh/v1
kind: ConstraintTemplate
metadata:
  name: requireresourcelimits
spec:
  crd:
    spec:
      names:
        kind: RequireResourceLimits
  targets:
    - target: admission.k8s.gatekeeper.sh
      rego: |
        package requireresourcelimits
        violation[{"msg": msg}] {
          container := input.review.object.spec.containers[_]
          not container.resources.limits.cpu
          msg := sprintf("Container %v must have CPU limits", [container.name])
        }

---
# Constraint — activate the policy
apiVersion: constraints.gatekeeper.sh/v1beta1
kind: RequireResourceLimits
metadata:
  name: require-cpu-limits
spec:
  match:
    kinds:
      - apiGroups: [""]
        kinds: ["Pod"]
    namespaces: ["production", "staging"]`
    },
    {
      step: 4,
      title: "Falco Runtime Security",
      explanation: "Falco monitors Linux system calls in real time and fires alerts when rules are triggered — for example, a process writing to /etc/passwd or a container running a shell.",
      code: `# Install Falco via Helm
helm repo add falcosecurity https://falcosecurity.github.io/charts
helm install falco falcosecurity/falco \\
  --namespace falco --create-namespace \\
  --set driver.kind=ebpf          # use eBPF driver (no kernel module needed)

# Example Falco rule (in /etc/falco/falco_rules.local.yaml)
- rule: Shell Spawned in Container
  desc: A shell was spawned inside a container
  condition: >
    spawned_process and
    container and
    proc.name in (shell_binaries)
  output: >
    Shell spawned in container
    (user=%user.name container=%container.name
     image=%container.image.repository cmd=%proc.cmdline)
  priority: WARNING
  tags: [container, shell, mitre_execution]

# View Falco alerts
kubectl logs -n falco -l app.kubernetes.io/name=falco --tail=50

# Falco outputs can be routed to Slack, PagerDuty, or Elasticsearch
# via falcosidekick`
    }
  ],
  keyTakeaways: [
    "Trivy scans images for CVEs at build time; integrate with --exit-code 1 in CI to block vulnerable images.",
    "ValidatingWebhookConfiguration intercepts API server calls and can reject non-compliant manifests before they are stored.",
    "OPA Gatekeeper uses Rego policies in ConstraintTemplates; Constraints activate policies with scope and parameters.",
    "Falco monitors syscalls at runtime using eBPF; it alerts on suspicious behaviour like shell spawning in containers.",
    "Defence-in-depth: scan at build time (Trivy) + enforce at admission (Gatekeeper) + detect at runtime (Falco).",
    "Use trivy k8s --report=summary cluster to scan a live cluster for misconfigurations and vulnerabilities."
  ],
  practiceQuestions: [
    mcq("secadv-q1", "At which stage does Trivy primarily detect vulnerabilities when integrated in CI?",
      ["At runtime in the cluster", "At image build time before deployment", "During admission control", "After deployment via DaemonSet"],
      1,
      "Trivy scans container images for CVEs at build time in the CI pipeline. Running trivy image with --exit-code 1 fails the pipeline before the image is pushed or deployed."
    ),
    mcq("secadv-q2", "What does OPA Gatekeeper's ConstraintTemplate define?",
      ["The cluster-wide network policy", "The Rego policy logic that enforces a governance rule", "The list of allowed container registries", "The RBAC rules for the OPA service account"],
      1,
      "A ConstraintTemplate contains the Rego policy logic and defines a new Constraint CRD kind. A Constraint (instance of that kind) then activates the policy with specific scope and parameters."
    ),
    mcq("secadv-q3", "Falco detects security threats by monitoring:",
      ["Kubernetes API server audit logs only", "Linux system calls (syscalls) on the host and in containers", "Container image layers", "Network packets"],
      1,
      "Falco uses eBPF or a kernel module to intercept Linux system calls. It matches these calls against rules and fires alerts when suspicious behaviour is detected, like a shell being spawned inside a container."
    ),
    coding("secadv-c1",
      "Write the trivy CLI commands to: (1) scan image 'api-service:v2.1' and fail if any CRITICAL severity CVEs are found, (2) scan the './k8s' directory for manifest misconfigurations.",
      `# 1. Scan image for CRITICAL CVEs (fail on found)
# TODO

# 2. Scan k8s manifests for misconfigurations
# TODO`,
      `# 1. Scan image for CRITICAL CVEs (fail on found)
trivy image --severity CRITICAL --exit-code 1 api-service:v2.1

# 2. Scan k8s manifests for misconfigurations
trivy config ./k8s`
    )
  ]
};

/* ── 11. Backup & Disaster Recovery ─────────────────────────────────────────── */
const TOPIC_BACKUP_DR = {
  id: "backup-disaster-recovery",
  title: "Backup & Disaster Recovery",
  courseId: "kubernetes",
  section: "advanced",
  prev: "security-advanced",
  next: "multi-cluster",
  introduction: `Production Kubernetes clusters require robust backup and disaster recovery strategies. Velero is the de-facto open-source tool for backing up Kubernetes resources and persistent volumes to object storage (S3, GCS, Azure Blob). It supports scheduled backups, namespace-scoped restores, and cluster migration. For the control plane, etcd snapshots are the lowest-level backup mechanism — a snapshot captures the entire cluster state. A complete DR plan combines both: Velero for application-level recovery and etcd snapshots for full cluster recovery.`,
  realWorldAnalogy: {
    title: "Bank Vault and Safety Deposit Box",
    body: `Velero is like a bank's nightly vault backup — at midnight, it photographs everything in the vault (cluster resources) and sends copies to an off-site facility (S3 bucket). If someone accidentally deletes a safety deposit box (namespace), you can restore just that box from yesterday's photo without touching everything else. etcd snapshots are like a complete blueprint of the entire bank building — every account, every safe, every record. If the building burns down (control plane corruption), you rebuild it from the blueprint. You need both: Velero for everyday "oops I deleted that deployment" recovery, and etcd snapshots for catastrophic "the entire cluster is gone" scenarios.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Velero Install and Backup",
      explanation: "Velero is installed with a cloud provider plugin that gives it access to object storage. The backup command captures all resources in specified namespaces.",
      code: `# Install Velero CLI
# https://velero.io/docs/latest/basic-install/

# Install Velero server with AWS S3 backend
velero install \\
  --provider aws \\
  --plugins velero/velero-plugin-for-aws:v1.8.0 \\
  --bucket my-velero-backups \\
  --backup-location-config region=us-east-1 \\
  --snapshot-location-config region=us-east-1 \\
  --secret-file ./credentials-velero

# Create a one-time backup of namespace 'production'
velero backup create production-backup \\
  --include-namespaces production \\
  --wait

# Backup all namespaces (cluster-wide)
velero backup create full-cluster-backup --wait

# Check backup status
velero backup describe production-backup
velero backup logs production-backup

# List all backups
velero backup get`
    },
    {
      step: 2,
      title: "Velero Schedule and Restore",
      explanation: "Scheduled backups run automatically on a cron expression. Restore recreates resources from a backup — you can restore an entire namespace or select specific resources.",
      code: `# Create a scheduled backup (daily at 2 AM UTC, keep 7 days)
velero schedule create daily-production \\
  --schedule "0 2 * * *" \\
  --include-namespaces production \\
  --ttl 168h0m0s

# List schedules
velero schedule get

# Restore an entire namespace from a backup
velero restore create --from-backup production-backup \\
  --include-namespaces production \\
  --wait

# Restore only specific resources
velero restore create --from-backup production-backup \\
  --include-resources deployments,services \\
  --selector app=myapp \\
  --wait

# Check restore status
velero restore get
velero restore describe <restore-name>

# Simulate a disaster and restore:
kubectl delete namespace production
velero restore create disaster-recovery --from-backup production-backup --wait`
    },
    {
      step: 3,
      title: "etcd Snapshot Backup and Restore",
      explanation: "etcd stores all cluster state. A snapshot captures a point-in-time copy. Store snapshots off-cluster in S3 or another durable store. Restore requires stopping the API server.",
      code: `# Take an etcd snapshot (run on control plane node)
ETCDCTL_API=3 etcdctl snapshot save /backup/etcd-snapshot-$(date +%Y%m%d).db \\
  --endpoints=https://127.0.0.1:2379 \\
  --cacert=/etc/kubernetes/pki/etcd/ca.crt \\
  --cert=/etc/kubernetes/pki/etcd/server.crt \\
  --key=/etc/kubernetes/pki/etcd/server.key

# Verify snapshot integrity
ETCDCTL_API=3 etcdctl snapshot status /backup/etcd-snapshot-20240101.db \\
  --write-out=table

# Restore etcd from snapshot (run on control plane node)
# 1. Stop kube-apiserver (remove from /etc/kubernetes/manifests)
mv /etc/kubernetes/manifests/kube-apiserver.yaml /tmp/

# 2. Restore etcd data
ETCDCTL_API=3 etcdctl snapshot restore /backup/etcd-snapshot-20240101.db \\
  --data-dir=/var/lib/etcd-restored \\
  --name=master \\
  --initial-cluster=master=https://192.168.1.10:2380 \\
  --initial-cluster-token=etcd-cluster-1 \\
  --initial-advertise-peer-urls=https://192.168.1.10:2380

# 3. Update etcd manifest to use new data-dir, restart kubelet
# 4. Restore kube-apiserver manifest`
    },
    {
      step: 4,
      title: "Cluster Recovery Checklist",
      explanation: "A complete DR runbook ensures consistent recovery. Document each step, assign owners, and test recovery procedures regularly in a non-production environment.",
      code: `# Cluster Recovery Checklist:

# BEFORE disaster (preparation):
# [ ] Daily Velero scheduled backups with 7-day TTL
# [ ] Hourly etcd snapshots copied to S3
# [ ] Kubeconfig and CA certificates stored securely off-cluster
# [ ] Document node count, network CIDRs, CNI plugin version
# [ ] Test restore procedure quarterly in staging

# DURING recovery (execution order):
# 1. Provision new control plane nodes (same K8s version)
#    kubeadm init --pod-network-cidr=10.244.0.0/16
# 2. Restore etcd snapshot to the new cluster's data directory
# 3. Reinstall CNI plugin (Calico/Flannel — same version)
#    kubectl apply -f calico.yaml
# 4. Rejoin worker nodes
#    kubeadm join <control-plane-ip>:6443 --token <token> ...
# 5. Restore application state with Velero
#    velero restore create from-snapshot --from-backup <latest-backup>
# 6. Verify services are running
#    kubectl get pods -A
#    kubectl get svc -A

# RTO (Recovery Time Objective) target: < 2 hours
# RPO (Recovery Point Objective) target: < 1 hour (hourly etcd snapshots)`
    }
  ],
  keyTakeaways: [
    "Velero backs up Kubernetes resources and PV snapshots to object storage; supports scheduled backups and selective restores.",
    "velero backup create and velero restore create are the core commands for on-demand backup and recovery.",
    "etcd snapshots (etcdctl snapshot save) capture the complete cluster state — essential for control plane recovery.",
    "Restore etcd by stopping kube-apiserver, running etcdctl snapshot restore with a new data-dir, then restarting.",
    "Document and test your DR procedure quarterly — untested backups are unreliable when you need them most.",
    "RTO/RPO targets drive backup frequency: hourly etcd snapshots + daily Velero backups is a common baseline."
  ],
  practiceQuestions: [
    mcq("bdr-q1", "What does Velero back up?",
      ["Only etcd data", "Only persistent volumes", "Kubernetes resource definitions and optionally persistent volume snapshots", "Only container images"],
      2,
      "Velero backs up Kubernetes API objects (Deployments, Services, ConfigMaps, Secrets, etc.) and optionally takes snapshots of persistent volumes via the cloud provider's snapshot API."
    ),
    mcq("bdr-q2", "Which command creates an etcd snapshot on a kubeadm cluster?",
      ["kubectl backup etcd", "etcdctl snapshot save <file> --endpoints=... --cacert=... --cert=... --key=...", "kubeadm etcd snapshot", "velero backup create --etcd"],
      1,
      "etcdctl snapshot save is the correct command. It requires the API version (ETCDCTL_API=3), endpoint, and TLS certificates. On kubeadm clusters, certs are in /etc/kubernetes/pki/etcd/."
    ),
    mcq("bdr-q3", "When restoring etcd from a snapshot, what must you do first?",
      ["Delete all namespaces", "Stop the kube-apiserver so it doesn't conflict with etcd data changes", "Run velero restore", "Scale down all Deployments to 0"],
      1,
      "You must stop kube-apiserver before restoring etcd. On kubeadm clusters, this is done by moving the kube-apiserver static pod manifest out of /etc/kubernetes/manifests/."
    ),
    coding("bdr-c1",
      "Write the Velero commands to: (1) create a scheduled backup of namespace 'payments' every day at 3 AM UTC keeping 5 days of backups (TTL 120h), (2) restore from a backup named 'payments-backup-20240501' into namespace 'payments'.",
      `# 1. Create scheduled backup
# TODO

# 2. Restore from named backup
# TODO`,
      `# 1. Create scheduled backup
velero schedule create daily-payments \\
  --schedule "0 3 * * *" \\
  --include-namespaces payments \\
  --ttl 120h0m0s

# 2. Restore from named backup
velero restore create \\
  --from-backup payments-backup-20240501 \\
  --include-namespaces payments \\
  --wait`
    )
  ]
};

/* ── 12. Multi-Cluster Management ───────────────────────────────────────────── */
const TOPIC_MULTI_CLUSTER = {
  id: "multi-cluster",
  title: "Multi-Cluster Management",
  courseId: "kubernetes",
  section: "advanced",
  prev: "backup-disaster-recovery",
  next: "cloud-kubernetes",
  introduction: `As organisations scale, a single Kubernetes cluster is rarely sufficient. Multi-cluster architectures address disaster recovery (active-active across regions), compliance (data sovereignty — workloads must stay in specific regions), scale (single clusters have node limits), and blast radius reduction (a cluster failure only affects its tenants). Cluster API (CAPI) provides a declarative Kubernetes-native API to provision and manage cluster infrastructure. Rancher provides a multi-cluster management UI. Federation v2 (now Kubefed) enables deploying resources across clusters from a single control plane.`,
  realWorldAnalogy: {
    title: "International Chain of Restaurants",
    body: `A single Kubernetes cluster is like one restaurant location. Multi-cluster is like running a chain: each location (cluster) operates independently — local staff (nodes), local kitchen (compute), local menu (workloads) — but head office (Cluster API / Rancher) manages standards, opens new locations (provisions clusters), and monitors all locations from one dashboard. Federation is like head office pushing a new menu item (Kubernetes resource) to all locations simultaneously instead of calling each restaurant separately. Each location still runs independently, so if the Paris branch (EU cluster) has a power outage, London and New York (other clusters) keep serving customers.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Cluster API (CAPI) — Declarative Cluster Provisioning",
      explanation: "Cluster API uses Kubernetes CRDs to declare cluster infrastructure. A management cluster runs CAPI controllers that provision and lifecycle-manage workload clusters.",
      code: `# Install clusterctl (Cluster API CLI)
curl -L https://github.com/kubernetes-sigs/cluster-api/releases/latest/download/clusterctl-linux-amd64 \\
  -o /usr/local/bin/clusterctl
chmod +x /usr/local/bin/clusterctl

# Initialize management cluster with AWS provider
clusterctl init --infrastructure aws

# Generate workload cluster manifest (AWS example)
clusterctl generate cluster my-workload-cluster \\
  --kubernetes-version v1.29.0 \\
  --control-plane-machine-count=3 \\
  --worker-machine-count=3 \\
  > my-cluster.yaml

# Apply the manifest to the management cluster
kubectl apply -f my-cluster.yaml

# Check cluster provisioning status
kubectl get clusters
kubectl get machines

# Get kubeconfig for the new workload cluster
clusterctl get kubeconfig my-workload-cluster > workload-kubeconfig.yaml`
    },
    {
      step: 2,
      title: "Rancher Multi-Cluster Management",
      explanation: "Rancher provides a web UI and API to manage multiple Kubernetes clusters across any infrastructure. Import existing clusters or provision new ones. Centralised RBAC, policy, and monitoring.",
      code: `# Install Rancher via Helm
helm repo add rancher-latest https://releases.rancher.com/server-charts/latest
helm install rancher rancher-latest/rancher \\
  --namespace cattle-system \\
  --create-namespace \\
  --set hostname=rancher.example.com \\
  --set bootstrapPassword=admin123 \\
  --set ingress.tls.source=letsEncrypt \\
  --set letsEncrypt.email=admin@example.com

# After Rancher is running, import an existing cluster:
# 1. In Rancher UI: Cluster Management → Import Existing
# 2. Run the displayed kubectl command on the target cluster:
kubectl apply -f https://rancher.example.com/v3/import/cluster-token.yaml

# Rancher fleet (GitOps) — deploy to multiple clusters
# fleet.yaml in a Git repo:
# apiVersion: fleet.cattle.io/v1alpha1
# kind: GitRepo
# spec:
#   repo: https://github.com/myorg/manifests
#   targets:
#     - clusterSelector:
#         matchLabels:
#           env: production`
    },
    {
      step: 3,
      title: "Federation v2 (Kubefed) Concepts",
      explanation: "Kubefed allows you to push Kubernetes resources to multiple clusters from a single federation control plane. Federated types wrap standard resources with overrides per cluster.",
      code: `# Install kubefedctl
curl -LO https://github.com/kubernetes-sigs/kubefed/releases/latest/download/kubefedctl-linux-amd64.tgz
tar zxvf kubefedctl-linux-amd64.tgz && mv kubefedctl /usr/local/bin/

# Initialize federation control plane
kubefedctl join cluster-east \\
  --cluster-context=cluster-east \\
  --host-cluster-context=federation-host \\
  --v=2

kubefedctl join cluster-west \\
  --cluster-context=cluster-west \\
  --host-cluster-context=federation-host \\
  --v=2

# Enable federation for Deployments
kubefedctl enable deployments.apps

# FederatedDeployment — deploy with per-cluster overrides
apiVersion: types.kubefed.io/v1beta1
kind: FederatedDeployment
metadata:
  name: myapp
  namespace: production
spec:
  template:           # base Deployment spec
    spec:
      replicas: 2
  overrides:
    - clusterName: cluster-east
      clusterOverrides:
        - path: /spec/replicas
          value: 5   # east cluster gets 5 replicas (higher traffic)
  placement:
    clusters:
      - name: cluster-east
      - name: cluster-west`
    },
    {
      step: 4,
      title: "Multi-Cluster Networking and Service Discovery",
      explanation: "Services in different clusters cannot discover each other by default. Solutions include Submariner (cross-cluster networking), Istio multi-cluster, or DNS-based routing via external-dns.",
      code: `# Submariner — cross-cluster L3 networking
# Install Submariner broker on management cluster
subctl deploy-broker --kubeconfig management.yaml

# Join workload clusters to Submariner
subctl join broker-info.subm \\
  --kubeconfig cluster-east.yaml \\
  --clusterid east

subctl join broker-info.subm \\
  --kubeconfig cluster-west.yaml \\
  --clusterid west

# Export a Service to be accessible from other clusters
kubectl apply -f - <<EOF
apiVersion: multicluster.x-k8s.io/v1alpha1
kind: ServiceExport
metadata:
  name: payment-service
  namespace: production
EOF

# The service is now discoverable from other clusters as:
# payment-service.production.svc.clusterset.local

# Check cross-cluster connectivity
subctl verify cluster-east.yaml cluster-west.yaml --verbose`
    }
  ],
  keyTakeaways: [
    "Cluster API (CAPI) provides a declarative Kubernetes-native way to provision and manage cluster lifecycle using CRDs.",
    "clusterctl init installs the management cluster components; clusterctl generate cluster produces workload cluster manifests.",
    "Rancher provides a multi-cluster management UI with centralised RBAC, monitoring, and GitOps via Fleet.",
    "Kubefed (Federation v2) allows deploying FederatedDeployments to multiple clusters with per-cluster overrides.",
    "Multi-cluster networking requires additional tooling (Submariner, Istio multi-cluster) — services are cluster-local by default.",
    "Key multi-cluster use cases: DR (active-active across regions), compliance (data sovereignty), and blast radius reduction."
  ],
  practiceQuestions: [
    mcq("mc-q1", "What is the role of the management cluster in Cluster API?",
      ["It runs production workloads", "It hosts CAPI controllers that provision and manage workload clusters", "It is the primary backup cluster", "It runs the Rancher UI"],
      1,
      "In Cluster API, the management cluster runs CAPI controllers and stores Cluster/Machine CRDs. It provisions and manages the lifecycle of workload clusters (which run actual applications)."
    ),
    mcq("mc-q2", "In Kubefed FederatedDeployment, what do 'overrides' allow?",
      ["Overriding RBAC rules per cluster", "Specifying different values for specific fields per cluster (e.g., different replica counts)", "Disabling federation for specific clusters", "Changing the base template globally"],
      1,
      "Overrides in a FederatedDeployment allow you to specify cluster-specific values for any field path (e.g., /spec/replicas). This lets east cluster run 5 replicas while west runs 2, from a single manifest."
    ),
    mcq("mc-q3", "Why are services in different Kubernetes clusters not discoverable by default?",
      ["Kubernetes DNS only resolves within the same cluster's namespace scope", "ServiceAccounts block cross-cluster calls", "NetworkPolicies block all external traffic", "kube-proxy handles cross-cluster routing"],
      0,
      "Kubernetes cluster DNS (CoreDNS) only resolves service names within the same cluster. There is no built-in mechanism for cross-cluster service discovery — tools like Submariner, Istio multi-cluster, or cloud load balancers are needed."
    ),
    coding("mc-c1",
      "Write the clusterctl commands to: (1) initialize a management cluster with the AWS infrastructure provider, (2) generate a workload cluster manifest named 'prod-cluster' with Kubernetes v1.29.0, 3 control plane nodes, 5 worker nodes, (3) apply the manifest.",
      `# 1. Initialize management cluster
# TODO

# 2. Generate workload cluster manifest
# TODO

# 3. Apply manifest
# TODO`,
      `# 1. Initialize management cluster
clusterctl init --infrastructure aws

# 2. Generate workload cluster manifest
clusterctl generate cluster prod-cluster \\
  --kubernetes-version v1.29.0 \\
  --control-plane-machine-count=3 \\
  --worker-machine-count=5 \\
  > prod-cluster.yaml

# 3. Apply manifest
kubectl apply -f prod-cluster.yaml`
    )
  ]
};

/* ── 13. Cloud Kubernetes (EKS, AKS, GKE) ───────────────────────────────────── */
const TOPIC_CLOUD_KUBERNETES = {
  id: "cloud-kubernetes",
  title: "Kubernetes on Cloud: EKS, AKS & GKE",
  courseId: "kubernetes",
  section: "advanced",
  prev: "multi-cluster",
  next: "performance-optimization",
  introduction: `All three major cloud providers offer managed Kubernetes services that handle control plane provisioning, upgrades, and availability — you only manage worker nodes and workloads. Amazon EKS (Elastic Kubernetes Service) integrates tightly with IAM, ALB, and EBS. Azure AKS (Azure Kubernetes Service) integrates with Azure AD, Azure CNI, and Azure Disks. Google GKE (Google Kubernetes Engine) is the most mature, with Autopilot mode that fully manages nodes. Each has a provider-specific CLI (eksctl, az, gcloud) and cloud-native storage, load balancing, and identity features.`,
  realWorldAnalogy: {
    title: "Managed Office Space vs. Building Your Own",
    body: `Running Kubernetes yourself (kubeadm) is like constructing your own office building — you own everything from the foundation (control plane VMs) to the furniture (worker nodes), and you maintain all of it. EKS/AKS/GKE are like leasing a managed office building — the landlord (cloud provider) handles the building structure (control plane), electrical systems (networking), and security desk (IAM), and you just bring your team (workloads) and arrange the furniture (node groups). GKE Autopilot takes this further — it is like a serviced office where even the desks and chairs (nodes) are managed; you just say "I need a meeting room for 10 people" and the provider figures out the space.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Amazon EKS — Create Cluster with eksctl",
      explanation: "eksctl is the official CLI for EKS. It provisions the EKS control plane, VPC, and node groups in one command, integrating with IAM roles for service accounts (IRSA).",
      code: `# Install eksctl
curl -sLO "https://github.com/eksctl-io/eksctl/releases/latest/download/eksctl_Linux_amd64.tar.gz"
tar -xzf eksctl_Linux_amd64.tar.gz && mv eksctl /usr/local/bin/

# Create EKS cluster (provisions control plane + managed node group)
eksctl create cluster \\
  --name my-eks-cluster \\
  --region us-east-1 \\
  --version 1.29 \\
  --nodegroup-name standard-workers \\
  --node-type t3.medium \\
  --nodes 3 \\
  --nodes-min 1 \\
  --nodes-max 5 \\
  --managed                    # use managed node groups

# Update kubeconfig to point to the new cluster
aws eks update-kubeconfig --name my-eks-cluster --region us-east-1

# Add a Fargate profile (serverless pods)
eksctl create fargateprofile \\
  --cluster my-eks-cluster \\
  --name fp-production \\
  --namespace production

# Enable IRSA (IAM Roles for Service Accounts)
eksctl utils associate-iam-oidc-provider \\
  --cluster my-eks-cluster --approve`
    },
    {
      step: 2,
      title: "Azure AKS — Create Cluster with az CLI",
      explanation: "Azure AKS integrates with Azure AD for RBAC and supports Azure CNI (VNet integration) and Azure Disk/File for storage. Use az aks commands for cluster lifecycle.",
      code: `# Login to Azure
az login
az account set --subscription "My Subscription"

# Create resource group
az group create --name myResourceGroup --location eastus

# Create AKS cluster with Azure CNI and Azure AD integration
az aks create \\
  --resource-group myResourceGroup \\
  --name myAKSCluster \\
  --node-count 3 \\
  --node-vm-size Standard_D2s_v3 \\
  --kubernetes-version 1.29.0 \\
  --network-plugin azure \\
  --network-policy azure \\
  --enable-aad \\
  --enable-azure-rbac \\
  --generate-ssh-keys

# Get credentials
az aks get-credentials \\
  --resource-group myResourceGroup \\
  --name myAKSCluster

# Add a node pool (spot instances for cost savings)
az aks nodepool add \\
  --resource-group myResourceGroup \\
  --cluster-name myAKSCluster \\
  --name spotnodepool \\
  --priority Spot \\
  --eviction-policy Delete \\
  --spot-max-price -1 \\
  --node-count 2`
    },
    {
      step: 3,
      title: "Google GKE — Create Cluster with gcloud",
      explanation: "GKE is the most mature managed Kubernetes offering. Autopilot mode removes node management entirely. Standard mode gives full control over node pools. Workload Identity replaces service account key files.",
      code: `# Install gcloud CLI and authenticate
gcloud auth login
gcloud config set project my-gcp-project

# Create Standard GKE cluster
gcloud container clusters create my-gke-cluster \\
  --region us-central1 \\
  --num-nodes 3 \\
  --machine-type e2-standard-2 \\
  --cluster-version 1.29 \\
  --enable-ip-alias \\
  --enable-autoscaling --min-nodes=1 --max-nodes=5 \\
  --enable-autorepair \\
  --enable-autoupgrade \\
  --workload-pool=my-gcp-project.svc.id.goog

# Create GKE Autopilot cluster (fully managed nodes)
gcloud container clusters create-auto my-autopilot-cluster \\
  --region us-central1

# Get credentials
gcloud container clusters get-credentials my-gke-cluster \\
  --region us-central1

# Add a preemptible (spot) node pool
gcloud container node-pools create preemptible-pool \\
  --cluster my-gke-cluster \\
  --region us-central1 \\
  --preemptible \\
  --num-nodes 3 \\
  --machine-type n1-standard-2`
    },
    {
      step: 4,
      title: "Cloud-Native Storage and Load Balancing",
      explanation: "Each cloud provider integrates with its native storage and load balancing via StorageClass and Service type LoadBalancer.",
      code: `# AWS EKS — EBS StorageClass
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: ebs-gp3
provisioner: ebs.csi.aws.com
parameters:
  type: gp3
  iops: "3000"
  throughput: "125"
reclaimPolicy: Retain
volumeBindingMode: WaitForFirstConsumer

---
# Azure AKS — Azure Disk StorageClass
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: azure-premium
provisioner: disk.csi.azure.com
parameters:
  skuName: Premium_LRS
reclaimPolicy: Delete
volumeBindingMode: WaitForFirstConsumer

---
# GKE — Persistent Disk StorageClass
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: gke-ssd
provisioner: pd.csi.storage.gke.io
parameters:
  type: pd-ssd
reclaimPolicy: Delete
volumeBindingMode: WaitForFirstConsumer

# Service type LoadBalancer — creates cloud load balancer automatically
apiVersion: v1
kind: Service
spec:
  type: LoadBalancer
  # EKS: creates ALB/NLB  |  AKS: creates Azure LB  |  GKE: creates GLB`
    }
  ],
  keyTakeaways: [
    "EKS uses eksctl for cluster provisioning; integrates with IAM (IRSA), ALB Ingress Controller, and EBS/EFS.",
    "AKS uses az aks create; integrates with Azure AD for RBAC, Azure CNI for VNet integration, and Azure Disk storage.",
    "GKE is the most mature; Autopilot mode is fully serverless (no node management). Integrates Workload Identity for GCP APIs.",
    "Service type LoadBalancer automatically provisions the cloud provider's load balancer (ALB, Azure LB, or GCE LB).",
    "All three support spot/preemptible node pools for significant cost savings on fault-tolerant workloads.",
    "Use cloud-specific StorageClass provisioners (ebs.csi.aws.com, disk.csi.azure.com, pd.csi.storage.gke.io) for persistent volumes."
  ],
  practiceQuestions: [
    mcq("cloud-q1", "Which tool is the recommended CLI for creating and managing Amazon EKS clusters?",
      ["kubectl", "awscli only", "eksctl", "kops"],
      2,
      "eksctl is the official CLI tool for EKS, created by Weaveworks and endorsed by AWS. It provisions the entire EKS cluster including VPC, subnets, node groups, and IAM roles with a single command."
    ),
    mcq("cloud-q2", "What is GKE Autopilot?",
      ["A feature that automatically updates kubectl", "A GKE mode where Google fully manages nodes — you only deploy workloads", "An autoscaling feature for Deployments", "A backup and restore service for GKE"],
      1,
      "GKE Autopilot is a mode where Google manages the underlying nodes, node pools, and infrastructure. You only interact with Kubernetes workload objects; node provisioning is fully abstracted."
    ),
    mcq("cloud-q3", "When you create a Service with type: LoadBalancer on AKS, what is automatically provisioned?",
      ["An Nginx ingress controller", "An Azure Load Balancer with a public IP in your resource group", "An Azure Application Gateway", "A VPN gateway"],
      1,
      "Creating a Service with type: LoadBalancer on AKS automatically provisions an Azure Load Balancer and assigns it a public IP. The cloud controller manager handles this integration."
    ),
    coding("cloud-c1",
      "Write the commands to create a GKE Standard cluster named 'prod-cluster' in region 'us-east1', with 3 nodes, machine type 'e2-standard-4', autoscaling enabled (min 2, max 8), and then get its credentials.",
      `# Create GKE cluster
# TODO

# Get credentials
# TODO`,
      `# Create GKE cluster
gcloud container clusters create prod-cluster \\
  --region us-east1 \\
  --num-nodes 3 \\
  --machine-type e2-standard-4 \\
  --enable-autoscaling \\
  --min-nodes=2 \\
  --max-nodes=8

# Get credentials
gcloud container clusters get-credentials prod-cluster \\
  --region us-east1`
    )
  ]
};

/* ── 14. Performance Optimization ───────────────────────────────────────────── */
const TOPIC_PERFORMANCE_OPTIMIZATION = {
  id: "performance-optimization",
  title: "Kubernetes Performance Optimization & Cost Management",
  courseId: "kubernetes",
  section: "advanced",
  prev: "cloud-kubernetes",
  next: "troubleshooting",
  introduction: `Kubernetes clusters often waste significant resources due to over-provisioned Pods, under-utilized nodes, and lack of cost visibility. Performance optimization and cost management involve right-sizing workloads (VPA recommendations, LimitRange guardrails), improving node bin packing (resource requests tuned to actual usage), leveraging spot/preemptible nodes for fault-tolerant workloads, and using cost monitoring tools like Kubecost or cloud-native cost dashboards. The goal is maintaining performance SLOs while minimising cloud spend.`,
  realWorldAnalogy: {
    title: "Hotel Room Utilization",
    body: `A hotel with 100 rooms (cluster nodes) where guests only use the TV and ignore the minibar, Jacuzzi, and king-size bed is wasting resources. LimitRange is the hotel policy "every room must have at most a standard TV and mini-fridge — no one gets a private cinema without requesting it." VPA recommendations are the hotel manager noticing "Room 42 only uses 10% of its amenities — let's give them a standard room instead of the suite." Spot instances are standby rooms rented at a steep discount from guests who vacated early — you get them cheap, but the hotel can reclaim them on short notice. Bin packing is fitting as many guests (Pods) as possible into each room (node) without wasting floor space.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "LimitRange — Default Resource Guardrails",
      explanation: "LimitRange sets default requests/limits for containers in a namespace, preventing unbounded resource consumption and ensuring the scheduler has accurate data for bin packing.",
      code: `# limitrange.yaml — set default requests and limits per container
apiVersion: v1
kind: LimitRange
metadata:
  name: default-limits
  namespace: production
spec:
  limits:
    - type: Container
      default:                   # applied if container has no limits
        cpu: 500m
        memory: 256Mi
      defaultRequest:            # applied if container has no requests
        cpu: 100m
        memory: 128Mi
      max:                       # hard ceiling — cannot exceed this
        cpu: "4"
        memory: 4Gi
      min:                       # floor — must request at least this
        cpu: 50m
        memory: 64Mi
    - type: PersistentVolumeClaim
      max:
        storage: 50Gi

# Verify LimitRange is applied
kubectl describe limitrange default-limits -n production`
    },
    {
      step: 2,
      title: "VPA for Right-Sizing Recommendations",
      explanation: "Run VPA in Off mode to get recommendations without disruption. Use the recommendations to update resource requests in your Helm values or Deployment manifests.",
      code: `# VPA in recommendation-only mode
apiVersion: autoscaling.k8s.io/v1
kind: VerticalPodAutoscaler
metadata:
  name: api-vpa
  namespace: production
spec:
  targetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-service
  updatePolicy:
    updateMode: "Off"     # recommendations only — no pod restarts

# Read VPA recommendations
kubectl describe vpa api-vpa -n production
# Look for:
# Recommendation:
#   Container Recommendations:
#     Container Name: api-service
#       Lower Bound: cpu:50m  memory:128Mi
#       Target:      cpu:200m memory:256Mi   <-- use these as requests
#       Upper Bound: cpu:500m memory:512Mi

# Apply recommendations to Deployment
kubectl set resources deployment api-service \\
  --requests=cpu=200m,memory=256Mi \\
  --limits=cpu=500m,memory=512Mi \\
  -n production`
    },
    {
      step: 3,
      title: "Spot/Preemptible Nodes for Cost Savings",
      explanation: "Spot instances (AWS), preemptible VMs (GCP), and Spot VMs (Azure) are 60-90% cheaper than on-demand. Use them for stateless, fault-tolerant workloads with node affinity and tolerations.",
      code: `# AWS EKS — add Spot node group
eksctl create nodegroup \\
  --cluster my-cluster \\
  --name spot-workers \\
  --spot \\
  --instance-types t3.medium,t3.large,t3a.medium \\
  --nodes-min 0 \\
  --nodes-max 20

# Nodes will have taint: node.kubernetes.io/lifecycle=spot:NoSchedule
# And label: node.kubernetes.io/lifecycle=spot

# Deployment tolerating spot nodes
apiVersion: apps/v1
kind: Deployment
metadata:
  name: batch-processor
spec:
  template:
    spec:
      tolerations:
        - key: "node.kubernetes.io/lifecycle"
          operator: "Equal"
          value: "spot"
          effect: "NoSchedule"
      affinity:
        nodeAffinity:
          preferredDuringSchedulingIgnoredDuringExecution:
            - weight: 100
              preference:
                matchExpressions:
                  - key: node.kubernetes.io/lifecycle
                    operator: In
                    values: ["spot"]
      containers:
        - name: processor
          image: batch-processor:1.0`
    },
    {
      step: 4,
      title: "Cost Monitoring with Kubecost",
      explanation: "Kubecost provides per-namespace, per-deployment, and per-team cost allocation based on resource usage and cloud pricing. It highlights idle resources and rightsizing opportunities.",
      code: `# Install Kubecost via Helm
helm repo add kubecost https://kubecost.github.io/cost-analyzer/
helm install kubecost kubecost/cost-analyzer \\
  --namespace kubecost \\
  --create-namespace \\
  --set kubecostToken="<your-token>"   # free token from kubecost.com

# Access Kubecost UI
kubectl port-forward svc/kubecost-cost-analyzer 9090:9090 -n kubecost
# Open http://localhost:9090

# Key Kubecost views:
# - Cost Allocation: cost by namespace/label/team
# - Savings: idle CPU/memory, rightsizing recommendations
# - Assets: cost per node and persistent volume

# Additional cost commands using kubectl
# Find pods with no resource requests (scheduler cannot bin-pack them)
kubectl get pods -A -o json | \\
  python3 -c "import json,sys; pods=json.load(sys.stdin)['items']; \\
  [print(p['metadata']['namespace'], p['metadata']['name']) \\
   for p in pods if not p['spec']['containers'][0].get('resources',{}).get('requests')]"

# Check node utilization
kubectl top nodes`
    }
  ],
  keyTakeaways: [
    "LimitRange sets namespace-wide default requests/limits and ceilings, ensuring every Pod has resource requests for accurate scheduling.",
    "VPA in Off mode provides right-sizing recommendations without Pod disruption — read them and update manifests manually.",
    "Spot/preemptible nodes cost 60-90% less; use tolerations + nodeAffinity preferences to land fault-tolerant workloads on them.",
    "Bin packing improves when resource requests accurately reflect actual usage — over-provisioned requests waste node capacity.",
    "Kubecost provides cost allocation by namespace/team and highlights idle resources and rightsizing opportunities.",
    "Common waste sources: over-provisioned CPU/memory requests, idle Deployments in dev namespaces, unattached PVCs."
  ],
  practiceQuestions: [
    mcq("perf-q1", "What is the purpose of LimitRange's 'defaultRequest' field?",
      ["Set the maximum CPU a container can use", "Automatically apply resource requests to containers that don't specify them", "Set the default storage class", "Define node resource thresholds"],
      1,
      "defaultRequest in a LimitRange is applied to any container in the namespace that does not explicitly set resource requests. This ensures the scheduler always has request data for bin packing decisions."
    ),
    mcq("perf-q2", "Why is using spot/preemptible nodes risky for stateful applications?",
      ["Spot nodes have lower CPU performance", "Spot nodes can be reclaimed by the cloud provider with little notice, causing Pod eviction", "Spot nodes do not support persistent volumes", "Spot nodes cannot run Kubernetes workloads"],
      1,
      "Cloud providers can reclaim spot/preemptible instances when capacity is needed elsewhere, typically with a 2-minute warning. Stateful applications (databases, etc.) can lose data or become unavailable if not designed for graceful eviction."
    ),
    mcq("perf-q3", "Which tool provides per-namespace cost allocation and rightsizing recommendations for Kubernetes?",
      ["kubectl top", "Prometheus", "Kubecost", "Vertical Pod Autoscaler"],
      2,
      "Kubecost provides cost allocation broken down by namespace, label, team, and resource type. It uses cloud pricing data and actual resource usage to show real costs and identify waste."
    ),
    coding("perf-c1",
      "Write a LimitRange YAML for namespace 'dev' that: sets default CPU request to 50m and memory request to 64Mi, sets default CPU limit to 200m and memory limit to 256Mi, and enforces a maximum of CPU 1 and memory 1Gi per container.",
      `apiVersion: v1
kind: LimitRange
metadata:
  name: dev-limits
  namespace: dev
spec:
  limits:
    - type: Container
      # TODO: default, defaultRequest, max`,
      `apiVersion: v1
kind: LimitRange
metadata:
  name: dev-limits
  namespace: dev
spec:
  limits:
    - type: Container
      default:
        cpu: 200m
        memory: 256Mi
      defaultRequest:
        cpu: 50m
        memory: 64Mi
      max:
        cpu: "1"
        memory: 1Gi`
    )
  ]
};

/* ── 15. Troubleshooting ─────────────────────────────────────────────────────── */
const TOPIC_TROUBLESHOOTING = {
  id: "troubleshooting",
  title: "Kubernetes Troubleshooting",
  courseId: "kubernetes",
  section: "advanced",
  prev: "performance-optimization",
  next: null,
  introduction: `Troubleshooting Kubernetes requires a systematic approach: observe symptoms, gather evidence, form hypotheses, and verify. The primary tools are kubectl describe (events and conditions), kubectl logs (container output), and kubectl get events (namespace-wide events sorted by time). Common failure modes are CrashLoopBackOff (application crash or misconfiguration), Pending (scheduling blocked by resource constraints or taints), OOMKilled (container exceeded memory limit), and ImagePullBackOff (image not found or registry credentials missing). Kubernetes 1.23+ adds kubectl debug for running ephemeral containers alongside broken Pods for live debugging.`,
  realWorldAnalogy: {
    title: "Hospital Emergency Triage",
    body: `Troubleshooting a Kubernetes cluster is like emergency room triage. kubectl get pods is the waiting room board — you see who is in trouble (CrashLoopBackOff, Pending, OOMKilled). kubectl describe pod is the doctor's assessment — it shows the full patient history (events, conditions, last state). kubectl logs is the patient's own account — what did the application say before it crashed? kubectl describe node is the bed availability board — are nodes at capacity? kubectl debug with an ephemeral container is like a specialist performing a live examination inside the operating theatre without stopping the patient's heart — you can poke around the running Pod's filesystem and network without restarting it.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CrashLoopBackOff Diagnosis",
      explanation: "CrashLoopBackOff means the container starts, crashes, and Kubernetes keeps restarting it with increasing back-off delays. Root causes: application error, missing config/secret, wrong command, bad healthcheck.",
      code: `# Step 1: Check pod status
kubectl get pods -n production
# NAME           READY   STATUS             RESTARTS   AGE
# myapp-xyz      0/1     CrashLoopBackOff   8          12m

# Step 2: Get crash details
kubectl describe pod myapp-xyz -n production
# Look at:
# - Last State: Terminated  Reason: Error  Exit Code: 1
# - Events: Back-off restarting failed container

# Step 3: Read logs from the crashed container
kubectl logs myapp-xyz -n production
# If already crashed, get previous logs:
kubectl logs myapp-xyz -n production --previous

# Step 4: Check if env vars / secrets are missing
kubectl describe pod myapp-xyz -n production | grep -A5 "Environment"
kubectl get secret my-app-secret -n production

# Step 5: Override the command to keep it running for investigation
kubectl debug myapp-xyz -n production \\
  --image=busybox --target=myapp -- sleep 3600`
    },
    {
      step: 2,
      title: "Pending Pod Diagnosis",
      explanation: "Pending means the scheduler cannot place the Pod. Root causes: insufficient CPU/memory, node selector/affinity mismatch, PVC not bound, taint not tolerated.",
      code: `# Step 1: Check pending pod events
kubectl describe pod pending-pod -n production
# Look for Events like:
# 0/3 nodes are available:
#   1 Insufficient cpu.
#   2 node(s) had untolerated taint {node-role.kubernetes.io/control-plane: }

# Step 2: Check node resources
kubectl top nodes
kubectl describe node worker-node-1 | grep -A10 "Allocated resources"

# Step 3: Check if PVC is bound (for pods with persistent volumes)
kubectl get pvc -n production
# If STATUS is Pending, check PV/StorageClass:
kubectl describe pvc my-pvc -n production

# Step 4: Verify node selector / affinity
kubectl get node --show-labels | grep disktype

# Step 5: Check taints on nodes
kubectl get nodes -o custom-columns=NAME:.metadata.name,TAINTS:.spec.taints

# Step 6: Temporarily remove a resource request to test
kubectl edit pod pending-pod -n production
# Or scale down other Deployments to free resources`
    },
    {
      step: 3,
      title: "OOMKilled and ImagePullBackOff",
      explanation: "OOMKilled: container used more memory than its limit and was killed by the kernel. ImagePullBackOff: kubelet cannot pull the container image from the registry.",
      code: `# OOMKilled diagnosis
kubectl describe pod oom-pod -n production
# Last State: Terminated  Reason: OOMKilled  Exit Code: 137

# Fix: increase memory limit in the Deployment
kubectl set resources deployment myapp \\
  --limits=memory=512Mi --requests=memory=256Mi -n production

# Or patch the Deployment directly
kubectl patch deployment myapp -n production \\
  --type=json \\
  -p='[{"op":"replace","path":"/spec/template/spec/containers/0/resources/limits/memory","value":"512Mi"}]'

# ImagePullBackOff diagnosis
kubectl describe pod pull-fail-pod -n production
# Events:
#   Failed to pull image "myregistry/myapp:v2.0": rpc error: code = Unknown
#   desc = failed to pull and unpack image: not found

# Common causes and fixes:
# 1. Wrong image tag — check registry
kubectl set image deployment/myapp myapp=myregistry/myapp:v2.1 -n production

# 2. Private registry — check imagePullSecret
kubectl get secret regcred -n production
kubectl create secret docker-registry regcred \\
  --docker-server=myregistry.io \\
  --docker-username=user \\
  --docker-password=pass \\
  -n production

# 3. Add imagePullSecrets to the Pod spec
kubectl patch deployment myapp -n production \\
  --type=json \\
  -p='[{"op":"add","path":"/spec/template/spec/imagePullSecrets","value":[{"name":"regcred"}]}]'`
    },
    {
      step: 4,
      title: "kubectl debug — Ephemeral Containers",
      explanation: "kubectl debug attaches an ephemeral container to a running Pod (Kubernetes 1.23+). Use it to inspect a broken Pod's filesystem, network, and processes without restarting it.",
      code: `# Add an ephemeral debug container to a running pod
kubectl debug -it broken-pod -n production \\
  --image=nicolaka/netshoot \\
  --target=main-container

# Inside the ephemeral container you can:
# - Check network: curl, nslookup, ping, netstat
nslookup database-service.production.svc.cluster.local
curl -v http://database-service:5432

# - Inspect processes: ps aux
ps aux   # see what's running in the pod

# - Check filesystem
ls /app/config
cat /etc/resolv.conf

# Debug a node (creates a privileged pod on the node)
kubectl debug node/worker-node-1 -it --image=ubuntu

# Copy a crashing pod to a new pod with a different command
# (useful when the original pod crashes before you can exec into it)
kubectl debug broken-pod -n production \\
  --copy-to=debug-pod \\
  --image=busybox \\
  -- sleep 3600
kubectl exec -it debug-pod -n production -- sh

# Get all events sorted by time (cluster-wide view)
kubectl get events -n production \\
  --sort-by=.lastTimestamp | tail -20`
    }
  ],
  keyTakeaways: [
    "CrashLoopBackOff: check kubectl logs --previous and kubectl describe for exit code and error message.",
    "Pending: check kubectl describe pod Events for scheduler reason (Insufficient CPU, taint, PVC unbound, node selector mismatch).",
    "OOMKilled (exit code 137): container exceeded memory limit — increase limits or fix memory leak in the application.",
    "ImagePullBackOff: wrong tag, private registry without imagePullSecrets, or network issue pulling from registry.",
    "kubectl debug --image=<debug-image> adds an ephemeral container to a running pod for live investigation without restart.",
    "kubectl get events --sort-by=.lastTimestamp is often the fastest way to understand what went wrong in a namespace."
  ],
  practiceQuestions: [
    mcq("ts-q1", "A pod shows status 'CrashLoopBackOff'. What is the FIRST kubectl command to run?",
      ["kubectl delete pod", "kubectl logs <pod> --previous", "kubectl exec -it <pod> -- sh", "kubectl rollout restart deployment"],
      1,
      "kubectl logs --previous retrieves the logs from the last terminated container instance, which usually contains the error message that caused the crash. This is the fastest way to diagnose CrashLoopBackOff."
    ),
    mcq("ts-q2", "A pod is in 'Pending' state. kubectl describe pod shows '0/3 nodes available: 3 Insufficient memory'. What should you do?",
      ["Restart the kubelet on all nodes", "Scale up the cluster (add nodes) or reduce the pod's memory request", "Delete and recreate the pod", "Check the image pull secrets"],
      1,
      "Pending due to Insufficient memory means no node has enough free memory to satisfy the pod's memory request. Solutions are: add more nodes, reduce the request, or free memory by removing other pods."
    ),
    mcq("ts-q3", "A container exits with exit code 137. What does this indicate?",
      ["The application ran successfully", "A configuration file was not found", "The container was killed by the kernel because it exceeded its memory limit (OOMKilled)", "The image could not be pulled"],
      2,
      "Exit code 137 (128 + 9, where 9 is SIGKILL) indicates the process was killed by the OS. In Kubernetes this most commonly means OOMKilled — the container exceeded its memory limit and the kernel's OOM killer terminated it."
    ),
    coding("ts-c1",
      "Write the kubectl commands to troubleshoot a pod named 'api-pod' in namespace 'backend' that is showing CrashLoopBackOff: (1) get detailed pod info including events, (2) retrieve logs from the previous crashed container, (3) attach an ephemeral debug container using image 'busybox'.",
      `# 1. Get detailed pod info
# TODO

# 2. Get logs from previous crashed container
# TODO

# 3. Attach ephemeral debug container
# TODO`,
      `# 1. Get detailed pod info
kubectl describe pod api-pod -n backend

# 2. Get logs from previous crashed container
kubectl logs api-pod -n backend --previous

# 3. Attach ephemeral debug container
kubectl debug -it api-pod -n backend \\
  --image=busybox \\
  --target=api-pod`
    )
  ]
};

/* ── Registry ────────────────────────────────────────────────────────────────── */
const K8S_ADVANCED_REGISTRY = {
  "kubernetes::advanced::networking-advanced": TOPIC_NETWORKING_ADVANCED,
  "kubernetes::advanced::k8s-security":        TOPIC_K8S_SECURITY,
  "kubernetes::advanced::helm":                TOPIC_HELM,
  "kubernetes::advanced::monitoring-logging":  TOPIC_MONITORING_LOGGING,
  "kubernetes::advanced::autoscaling":         TOPIC_AUTOSCALING,
  "kubernetes::advanced::advanced-scheduling": TOPIC_ADVANCED_SCHEDULING,
  "kubernetes::advanced::cicd-kubernetes":     TOPIC_CICD_KUBERNETES,
  "kubernetes::advanced::service-mesh":        TOPIC_SERVICE_MESH,
  "kubernetes::advanced::operators-crds":      TOPIC_OPERATORS_CRDS,
  "kubernetes::advanced::security-advanced":   TOPIC_SECURITY_ADVANCED,
  "kubernetes::advanced::backup-disaster-recovery": TOPIC_BACKUP_DR,
  "kubernetes::advanced::multi-cluster":       TOPIC_MULTI_CLUSTER,
  "kubernetes::advanced::cloud-kubernetes":    TOPIC_CLOUD_KUBERNETES,
  "kubernetes::advanced::performance-optimization": TOPIC_PERFORMANCE_OPTIMIZATION,
  "kubernetes::advanced::troubleshooting":     TOPIC_TROUBLESHOOTING,
};

export function getK8sAdvancedContent(courseId, section, topicId) {
  return K8S_ADVANCED_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
