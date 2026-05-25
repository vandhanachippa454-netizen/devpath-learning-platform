function mcq(id, question, options, answerIndex, explanation) {
  return { type: "mcq", id, question, options, answerIndex, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

const SERVICES_TOPIC = {
  id: "services",
  title: "Kubernetes Services",
  courseId: "kubernetes",
  section: "core",
  prev: null,
  next: "labels-selectors",
  introduction:
    "A Kubernetes Service provides a stable network endpoint to access a group of pods, abstracting away pod IP churn as pods are created and destroyed. Services come in four types — ClusterIP, NodePort, LoadBalancer, and ExternalName — each suited to different access patterns.",
  realWorldAnalogy: {
    title: "Hotel Front Desk",
    body:
      "Pods are like hotel rooms that change numbers frequently. A Service is the front-desk phone extension that always reaches the right room regardless of what room number was assigned today. Guests (clients) never need to know the actual room — they just dial the extension.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "ClusterIP — Internal Access Only",
      explanation:
        "The default type. Assigns a virtual IP reachable only inside the cluster. Ideal for microservice-to-microservice communication that should never be exposed externally.",
      code: `# ClusterIP Service (default)
apiVersion: v1
kind: Service
metadata:
  name: my-clusterip-svc
spec:
  type: ClusterIP          # default; omitting 'type' also gives ClusterIP
  selector:
    app: backend
  ports:
    - port: 80             # port the Service listens on
      targetPort: 8080     # port on the pod`,
    },
    {
      step: 2,
      title: "NodePort — External Access via Node",
      explanation:
        "Opens a static port (30000–32767) on every node's IP. Traffic arriving at <NodeIP>:<NodePort> is forwarded to the Service. Useful for dev/test without a cloud load balancer.",
      code: `# NodePort Service
apiVersion: v1
kind: Service
metadata:
  name: my-nodeport-svc
spec:
  type: NodePort
  selector:
    app: frontend
  ports:
    - port: 80
      targetPort: 3000
      nodePort: 31000      # must be in range 30000-32767`,
    },
    {
      step: 3,
      title: "LoadBalancer — Cloud-Managed External LB",
      explanation:
        "Extends NodePort by provisioning an external load balancer through the cloud provider (AWS ELB, GCP LB, etc.). The LB's public IP is written back to the Service's EXTERNAL-IP field.",
      code: `# LoadBalancer Service
apiVersion: v1
kind: Service
metadata:
  name: my-lb-svc
spec:
  type: LoadBalancer
  selector:
    app: frontend
  ports:
    - port: 80
      targetPort: 3000
# kubectl get svc my-lb-svc  →  EXTERNAL-IP column shows cloud IP`,
    },
    {
      step: 4,
      title: "ExternalName — DNS Alias",
      explanation:
        "Maps a Service name to an external DNS hostname. No proxying or port forwarding happens; kube-dns returns a CNAME record. Useful for abstracting external databases or SaaS endpoints.",
      code: `# ExternalName Service
apiVersion: v1
kind: Service
metadata:
  name: my-db-alias
  namespace: production
spec:
  type: ExternalName
  externalName: db.example.com   # kube-dns returns CNAME to this
# Pods can now use: my-db-alias.production.svc.cluster.local`,
    },
  ],
  keyTakeaways: [
    "ClusterIP is internal-only and is the default Service type.",
    "NodePort exposes the app on every node's IP at a static high port (30000–32767).",
    "LoadBalancer delegates external LB provisioning to the cloud provider.",
    "ExternalName creates a DNS alias (CNAME) to an external hostname with no traffic proxying.",
  ],
  practiceQuestions: [
    mcq(
      "svc-q1",
      "Which Service type is reachable only from within the cluster?",
      ["NodePort", "LoadBalancer", "ClusterIP", "ExternalName"],
      2,
      "ClusterIP assigns a virtual IP that is only routable inside the cluster network."
    ),
    mcq(
      "svc-q2",
      "What is the valid range for a NodePort value?",
      ["1–1023", "8000–9000", "30000–32767", "Any port above 1024"],
      2,
      "Kubernetes reserves the range 30000–32767 for NodePort services by default."
    ),
    mcq(
      "svc-q3",
      "A team wants to refer to an external managed database using a Kubernetes-native DNS name inside pods. Which Service type should they use?",
      ["ClusterIP", "NodePort", "LoadBalancer", "ExternalName"],
      3,
      "ExternalName maps a Service to an external DNS hostname via a CNAME, so pods can use a cluster-local name."
    ),
    coding(
      "svc-c1",
      "Write a Service YAML that exposes a Deployment with label app=api on container port 8080, accessible from outside the cluster on node port 31500.",
      `apiVersion: v1
kind: Service
metadata:
  name: api-service
spec:
  type: ___
  selector:
    app: ___
  ports:
    - port: 80
      targetPort: ___
      nodePort: ___`,
      `apiVersion: v1
kind: Service
metadata:
  name: api-service
spec:
  type: NodePort
  selector:
    app: api
  ports:
    - port: 80
      targetPort: 8080
      nodePort: 31500`
    ),
  ],
};

const LABELS_SELECTORS_TOPIC = {
  id: "labels-selectors",
  title: "Labels and Selectors",
  courseId: "kubernetes",
  section: "core",
  prev: "services",
  next: "configmaps",
  introduction:
    "Labels are arbitrary key-value pairs attached to any Kubernetes object, enabling grouping, filtering, and targeting of resources. Selectors use those labels to define which objects a controller or Service should manage.",
  realWorldAnalogy: {
    title: "Luggage Tags at an Airport",
    body:
      "Every bag (pod) gets tags showing destination, owner, and priority. Conveyor belts (Services, Deployments) are configured to grab only bags matching a specific tag combination. Add or remove a tag and the bag instantly falls into a different group without moving it physically.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Attaching Labels to Resources",
      explanation:
        "Labels live under metadata.labels. Any key-value string pair is valid. Common conventions include app, env, tier, and version. Labels can be added at creation time or updated later with kubectl label.",
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deploy
  labels:
    app: nginx
    env: production
    tier: frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nginx          # must match pod template labels
  template:
    metadata:
      labels:
        app: nginx
        env: production
        tier: frontend`,
    },
    {
      step: 2,
      title: "Selecting Pods with a Service",
      explanation:
        "A Service's spec.selector field is a simple equality-based selector. Every pod whose labels contain all the listed key-value pairs receives traffic from the Service.",
      code: `apiVersion: v1
kind: Service
metadata:
  name: nginx-svc
spec:
  selector:
    app: nginx            # targets ALL pods where app=nginx
    tier: frontend        # AND tier=frontend
  ports:
    - port: 80
      targetPort: 80`,
    },
    {
      step: 3,
      title: "Filtering with kubectl",
      explanation:
        "kubectl get supports -l (--selector) for label filtering. You can use equality (=, !=) and set-based (in, notin, exists) expressions from the command line.",
      code: `# List pods with a specific label
kubectl get pods -l app=nginx

# Multiple label conditions (AND)
kubectl get pods -l app=nginx,env=production

# Set-based selector
kubectl get pods -l 'env in (staging, production)'

# Show labels in output
kubectl get pods --show-labels

# Add a label imperatively
kubectl label pod my-pod version=v2

# Remove a label (trailing dash)
kubectl label pod my-pod version-`,
    },
    {
      step: 4,
      title: "matchExpressions for Advanced Selectors",
      explanation:
        "Deployments and other controllers support matchExpressions in addition to matchLabels, allowing set-based conditions like In, NotIn, Exists, and DoesNotExist.",
      code: `selector:
  matchLabels:
    app: nginx
  matchExpressions:
    - key: env
      operator: In
      values: [staging, production]
    - key: deprecated
      operator: DoesNotExist`,
    },
  ],
  keyTakeaways: [
    "Labels are key-value metadata attached to any Kubernetes object for grouping and selection.",
    "Services use spec.selector (equality-based) to route traffic to matching pods.",
    "Deployments support both matchLabels and matchExpressions for richer selection logic.",
    "kubectl get -l allows filtering by labels directly from the command line.",
  ],
  practiceQuestions: [
    mcq(
      "ls-q1",
      "A Service with selector app=web will match which pod?",
      [
        "A pod with labels app=web, env=prod",
        "A pod with only label env=prod",
        "A pod with label app=api",
        "A pod with no labels",
      ],
      0,
      "A selector matches any pod that contains ALL specified key-value pairs; extra labels on the pod are ignored."
    ),
    mcq(
      "ls-q2",
      "Which kubectl command lists all pods where env is either staging or production?",
      [
        "kubectl get pods -l env=staging,env=production",
        "kubectl get pods -l 'env in (staging, production)'",
        "kubectl get pods --env staging,production",
        "kubectl get pods -l env!=development",
      ],
      1,
      "Set-based selectors use the 'in' operator inside single quotes on the command line."
    ),
    mcq(
      "ls-q3",
      "What happens if a pod's labels no longer match a Service's selector?",
      [
        "The pod is deleted automatically",
        "The pod is drained",
        "The pod stops receiving traffic from that Service",
        "The Service deletes the pod endpoint and restarts it",
      ],
      2,
      "Endpoints are dynamically updated; a pod whose labels stop matching the selector is removed from the Service's endpoint list."
    ),
    coding(
      "ls-c1",
      "Write a Deployment YAML for app=backend, env=prod with 2 replicas, and a matching ClusterIP Service on port 5000 targeting container port 5000.",
      `# Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend-deploy
spec:
  replicas: ___
  selector:
    matchLabels:
      app: ___
  template:
    metadata:
      labels:
        app: ___
        env: ___
    spec:
      containers:
      - name: backend
        image: my-backend:latest
        ports:
        - containerPort: ___
---
# Service
apiVersion: v1
kind: Service
metadata:
  name: backend-svc
spec:
  selector:
    app: ___
    env: ___
  ports:
  - port: ___
    targetPort: ___`,
      `apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend-deploy
spec:
  replicas: 2
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
        env: prod
    spec:
      containers:
      - name: backend
        image: my-backend:latest
        ports:
        - containerPort: 5000
---
apiVersion: v1
kind: Service
metadata:
  name: backend-svc
spec:
  selector:
    app: backend
    env: prod
  ports:
  - port: 5000
    targetPort: 5000`
    ),
  ],
};

const CONFIGMAPS_TOPIC = {
  id: "configmaps",
  title: "ConfigMaps",
  courseId: "kubernetes",
  section: "core",
  prev: "labels-selectors",
  next: "secrets",
  introduction:
    "ConfigMaps store non-sensitive configuration data as key-value pairs, decoupling application config from container images. Pods consume ConfigMaps as environment variables, command arguments, or mounted files.",
  realWorldAnalogy: {
    title: "Restaurant Menu Board",
    body:
      "A ConfigMap is like a menu board — it holds the current prices and items (config) separately from the kitchen (application). When prices change, only the board is updated; the kitchen code stays the same. Every waiter (pod) reads from the same board.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating a ConfigMap",
      explanation:
        "ConfigMaps can be created imperatively from literals or files, or declaratively via YAML. Keys become the configuration identifiers and values hold the configuration data.",
      code: `# Imperative from literals
kubectl create configmap app-config \\
  --from-literal=APP_ENV=production \\
  --from-literal=LOG_LEVEL=info

# Declarative YAML
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  APP_ENV: production
  LOG_LEVEL: info
  DB_HOST: postgres.default.svc.cluster.local`,
    },
    {
      step: 2,
      title: "Injecting as Environment Variables",
      explanation:
        "Use envFrom to inject all keys as environment variables at once, or valueFrom.configMapKeyRef to pick individual keys. This keeps the container image generic.",
      code: `spec:
  containers:
  - name: app
    image: my-app:1.0
    envFrom:
    - configMapRef:
        name: app-config    # all keys become env vars
    env:
    - name: SPECIFIC_KEY
      valueFrom:
        configMapKeyRef:
          name: app-config
          key: LOG_LEVEL    # only this key`,
    },
    {
      step: 3,
      title: "Mounting as Files (Volume)",
      explanation:
        "Mount a ConfigMap as a volume to project each key as a file inside the container. Useful for config files like nginx.conf or application.properties.",
      code: `spec:
  volumes:
  - name: config-vol
    configMap:
      name: app-config
  containers:
  - name: app
    image: my-app:1.0
    volumeMounts:
    - name: config-vol
      mountPath: /etc/config   # each key becomes a file here
# /etc/config/APP_ENV contains "production"
# /etc/config/LOG_LEVEL contains "info"`,
    },
    {
      step: 4,
      title: "Updating ConfigMaps",
      explanation:
        "ConfigMaps can be updated with kubectl apply or kubectl edit. Volume-mounted ConfigMaps are refreshed automatically after a short sync period (kubelet's sync interval, ~1 min). Environment-variable-based injections require a pod restart to pick up changes.",
      code: `# Update a single key imperatively
kubectl create configmap app-config \\
  --from-literal=LOG_LEVEL=debug \\
  --dry-run=client -o yaml | kubectl apply -f -

# Check current values
kubectl describe configmap app-config

# Restart pods to reload env-var based config
kubectl rollout restart deployment my-deploy`,
    },
  ],
  keyTakeaways: [
    "ConfigMaps separate configuration data from container images, enabling environment-specific deployments.",
    "envFrom injects all keys as environment variables; valueFrom picks individual keys.",
    "Volume mounts project ConfigMap keys as files, ideal for config file formats.",
    "Volume-mounted ConfigMaps auto-refresh; env-var injections require a pod restart.",
  ],
  practiceQuestions: [
    mcq(
      "cm-q1",
      "Which ConfigMap consumption method automatically reflects updates without restarting pods?",
      [
        "envFrom with configMapRef",
        "env with valueFrom.configMapKeyRef",
        "Volume mount",
        "Command-line arguments",
      ],
      2,
      "Volume-mounted ConfigMaps are refreshed by kubelet periodically (default ~1 minute) without requiring pod restarts."
    ),
    mcq(
      "cm-q2",
      "What is the correct field to inject all keys of a ConfigMap as environment variables?",
      ["env", "envFrom", "volumeMounts", "configRef"],
      1,
      "envFrom with a configMapRef entry injects every key in the ConfigMap as an environment variable."
    ),
    mcq(
      "cm-q3",
      "A ConfigMap stores an nginx.conf file content. What is the best way to provide it to an nginx pod?",
      [
        "env with valueFrom",
        "envFrom",
        "Volume mount",
        "Bake it into the Docker image",
      ],
      2,
      "Volume mounts project ConfigMap keys as files, making them ideal for configuration files like nginx.conf."
    ),
    coding(
      "cm-c1",
      "Create a ConfigMap YAML named db-config with keys DB_HOST=mysql, DB_PORT=3306, and write a Pod spec that injects both keys as environment variables using envFrom.",
      `# ConfigMap
apiVersion: v1
kind: ConfigMap
metadata:
  name: ___
data:
  DB_HOST: ___
  DB_PORT: ___
---
# Pod
apiVersion: v1
kind: Pod
metadata:
  name: app-pod
spec:
  containers:
  - name: app
    image: my-app:1.0
    envFrom:
    - ___:
        name: ___`,
      `apiVersion: v1
kind: ConfigMap
metadata:
  name: db-config
data:
  DB_HOST: mysql
  DB_PORT: "3306"
---
apiVersion: v1
kind: Pod
metadata:
  name: app-pod
spec:
  containers:
  - name: app
    image: my-app:1.0
    envFrom:
    - configMapRef:
        name: db-config`
    ),
  ],
};

const SECRETS_TOPIC = {
  id: "secrets",
  title: "Secrets",
  courseId: "kubernetes",
  section: "core",
  prev: "configmaps",
  next: "volumes-storage",
  introduction:
    "Kubernetes Secrets store sensitive data such as passwords, tokens, and TLS certificates separately from application code, using base64 encoding and optional at-rest encryption. Pods consume Secrets as environment variables or mounted files, similar to ConfigMaps but with additional access controls.",
  realWorldAnalogy: {
    title: "Safe Deposit Box",
    body:
      "A Secret is like a bank's safe deposit box. The bank (Kubernetes) stores your valuables (credentials) and only authorized users (pods with the right ServiceAccount) can open the box. You don't carry your valuables everywhere — you retrieve them when needed.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Secret Types and Base64 Encoding",
      explanation:
        "The most common type is Opaque (arbitrary key-value data). Other built-in types include kubernetes.io/dockerconfigjson for registry credentials and kubernetes.io/tls for TLS certs. Values must be base64-encoded in YAML; kubectl create secret handles encoding automatically.",
      code: `# Base64 encode a value (bash)
# echo -n 'my-password' | base64   →  bXktcGFzc3dvcmQ=

# Opaque Secret (YAML with pre-encoded values)
apiVersion: v1
kind: Secret
metadata:
  name: db-secret
type: Opaque
data:
  DB_USER: YWRtaW4=          # base64 of "admin"
  DB_PASS: bXktcGFzc3dvcmQ=  # base64 of "my-password"`,
    },
    {
      step: 2,
      title: "Creating Secrets Imperatively",
      explanation:
        "kubectl create secret generic handles base64 encoding automatically. For TLS secrets, kubectl create secret tls takes cert and key files directly.",
      code: `# Generic (Opaque) secret — kubectl handles encoding
kubectl create secret generic db-secret \\
  --from-literal=DB_USER=admin \\
  --from-literal=DB_PASS=my-password

# Docker registry secret
kubectl create secret docker-registry regcred \\
  --docker-server=registry.example.com \\
  --docker-username=user \\
  --docker-password=pass

# TLS secret from cert files
kubectl create secret tls my-tls \\
  --cert=tls.crt --key=tls.key`,
    },
    {
      step: 3,
      title: "Injecting Secrets as Environment Variables",
      explanation:
        "Use envFrom with secretRef to inject all keys, or env with valueFrom.secretKeyRef to pick individual keys. The values are decoded automatically by kubelet before being passed to the container.",
      code: `spec:
  containers:
  - name: app
    image: my-app:1.0
    envFrom:
    - secretRef:
        name: db-secret       # all keys become env vars (decoded)
    env:
    - name: DB_PASSWORD       # individual key override
      valueFrom:
        secretKeyRef:
          name: db-secret
          key: DB_PASS`,
    },
    {
      step: 4,
      title: "Mounting Secrets as Files",
      explanation:
        "Secrets can be volume-mounted so each key appears as a file containing the decoded value. This is the recommended approach for TLS certificates and SSH keys because files have tighter filesystem permission controls.",
      code: `spec:
  volumes:
  - name: secret-vol
    secret:
      secretName: db-secret
      defaultMode: 0400      # read-only for owner
  containers:
  - name: app
    image: my-app:1.0
    volumeMounts:
    - name: secret-vol
      mountPath: /etc/secrets
      readOnly: true
# /etc/secrets/DB_USER contains decoded "admin"`,
    },
  ],
  keyTakeaways: [
    "Secrets store sensitive data as base64-encoded values; kubectl create secret handles encoding.",
    "Opaque, docker-registry, and TLS are the three most common Secret types.",
    "envFrom with secretRef injects all secret keys as environment variables.",
    "Volume-mounting secrets with restrictive file permissions (0400) is the most secure consumption method.",
  ],
  practiceQuestions: [
    mcq(
      "sec-q1",
      "What encoding does Kubernetes use to store Secret values in YAML?",
      ["AES-256", "base64", "SHA-256 hash", "Plain text"],
      1,
      "Secret values are base64-encoded in YAML (not encrypted by default). Encryption at rest requires additional cluster configuration."
    ),
    mcq(
      "sec-q2",
      "Which Secret type should you use to store Docker registry credentials?",
      [
        "Opaque",
        "kubernetes.io/tls",
        "kubernetes.io/dockerconfigjson",
        "kubernetes.io/service-account-token",
      ],
      2,
      "kubernetes.io/dockerconfigjson is the dedicated type for Docker registry credentials, and pods reference it via imagePullSecrets."
    ),
    mcq(
      "sec-q3",
      "What is the main advantage of mounting a Secret as a volume file over injecting it as an environment variable?",
      [
        "Faster access",
        "Automatic base64 decoding",
        "File permissions can restrict access more precisely",
        "Values are encrypted",
      ],
      2,
      "File-mounted secrets can use restrictive Unix permissions (e.g., 0400), limiting which processes inside the container can read them."
    ),
    coding(
      "sec-c1",
      "Create a Secret YAML named api-secret with key API_KEY set to the base64 encoding of 'supersecret'. Then write a Pod that mounts this secret at /run/secrets.",
      `# Hint: base64 of 'supersecret' is c3VwZXJzZWNyZXQ=

apiVersion: v1
kind: Secret
metadata:
  name: ___
type: Opaque
data:
  API_KEY: ___
---
apiVersion: v1
kind: Pod
metadata:
  name: api-pod
spec:
  volumes:
  - name: ___
    secret:
      secretName: ___
  containers:
  - name: app
    image: my-app:1.0
    volumeMounts:
    - name: ___
      mountPath: ___
      readOnly: ___`,
      `apiVersion: v1
kind: Secret
metadata:
  name: api-secret
type: Opaque
data:
  API_KEY: c3VwZXJzZWNyZXQ=
---
apiVersion: v1
kind: Pod
metadata:
  name: api-pod
spec:
  volumes:
  - name: secret-vol
    secret:
      secretName: api-secret
  containers:
  - name: app
    image: my-app:1.0
    volumeMounts:
    - name: secret-vol
      mountPath: /run/secrets
      readOnly: true`
    ),
  ],
};

const VOLUMES_STORAGE_TOPIC = {
  id: "volumes-storage",
  title: "Volumes and Storage",
  courseId: "kubernetes",
  section: "core",
  prev: "secrets",
  next: "statefulsets",
  introduction:
    "Kubernetes volumes decouple storage lifecycle from pod lifecycle, ranging from ephemeral scratch space to durable network storage. PersistentVolumes (PV), PersistentVolumeClaims (PVC), and StorageClasses form the three-layer abstraction for managing durable storage.",
  realWorldAnalogy: {
    title: "Hotel Room vs Long-Term Parking",
    body:
      "emptyDir is like the hotel room desk — it exists only while you stay (pod lifetime). A PersistentVolume is like a long-term parking spot in the garage — it exists independently of who is using it. A PVC is your parking ticket that says you have a reserved spot of at least size X.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Ephemeral Volumes: emptyDir and hostPath",
      explanation:
        "emptyDir creates a temporary directory that lives for the pod's lifetime; useful for caching or sharing data between containers in a pod. hostPath mounts a directory from the node's filesystem — useful for accessing host resources but not portable across nodes.",
      code: `spec:
  volumes:
  - name: cache-vol
    emptyDir: {}              # deleted when pod terminates
  - name: host-log-vol
    hostPath:
      path: /var/log/app      # node filesystem path
      type: DirectoryOrCreate
  containers:
  - name: app
    volumeMounts:
    - name: cache-vol
      mountPath: /tmp/cache
    - name: host-log-vol
      mountPath: /logs`,
    },
    {
      step: 2,
      title: "PersistentVolume (PV) — Cluster Storage Resource",
      explanation:
        "A PV is a cluster-level resource representing a piece of physical storage (NFS, cloud disk, etc.) provisioned by an admin. It has an access mode (ReadWriteOnce, ReadOnlyMany, ReadWriteMany) and a reclaim policy (Retain, Delete).",
      code: `apiVersion: v1
kind: PersistentVolume
metadata:
  name: my-pv
spec:
  capacity:
    storage: 10Gi
  accessModes:
    - ReadWriteOnce            # one node can mount read/write
  persistentVolumeReclaimPolicy: Retain
  hostPath:                    # example: using hostPath as backing
    path: /data/my-pv`,
    },
    {
      step: 3,
      title: "PersistentVolumeClaim (PVC) — Storage Request",
      explanation:
        "A PVC is a namespace-scoped request for storage. Kubernetes matches it to an available PV that satisfies the capacity and access mode requirements. Once bound, the PVC is used in pod specs like any other volume.",
      code: `apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: my-pvc
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 5Gi             # request at least 5Gi
---
# Pod using the PVC
spec:
  volumes:
  - name: data-vol
    persistentVolumeClaim:
      claimName: my-pvc
  containers:
  - name: app
    volumeMounts:
    - name: data-vol
      mountPath: /data`,
    },
    {
      step: 4,
      title: "StorageClass — Dynamic Provisioning",
      explanation:
        "StorageClass enables dynamic PV provisioning: when a PVC references a StorageClass, the cluster automatically creates a PV backed by the specified provisioner (e.g., EBS, GCE-PD, NFS). No manual PV creation is needed.",
      code: `apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-ssd
provisioner: kubernetes.io/aws-ebs
parameters:
  type: gp3
reclaimPolicy: Delete
---
# PVC referencing StorageClass
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: dynamic-pvc
spec:
  storageClassName: fast-ssd   # triggers dynamic provisioning
  accessModes: [ReadWriteOnce]
  resources:
    requests:
      storage: 20Gi`,
    },
  ],
  keyTakeaways: [
    "emptyDir provides pod-lifetime ephemeral storage; hostPath mounts the node's filesystem.",
    "PersistentVolumes are cluster-level storage resources with capacity and access mode constraints.",
    "PersistentVolumeClaims are namespace-scoped requests that bind to matching PVs.",
    "StorageClasses enable dynamic PV provisioning, eliminating manual PV management.",
  ],
  practiceQuestions: [
    mcq(
      "vs-q1",
      "What happens to data in an emptyDir volume when a pod is deleted?",
      [
        "It is backed up automatically",
        "It persists on the node",
        "It is deleted",
        "It moves to the next scheduled pod",
      ],
      2,
      "emptyDir is ephemeral — it is created when a pod starts and destroyed when the pod terminates."
    ),
    mcq(
      "vs-q2",
      "Which access mode allows a volume to be mounted read/write by only one node at a time?",
      ["ReadOnlyMany", "ReadWriteMany", "ReadWriteOnce", "ReadWriteNode"],
      2,
      "ReadWriteOnce (RWO) allows a single node to mount the volume read-write; multiple pods on the same node can use it."
    ),
    mcq(
      "vs-q3",
      "What is the purpose of a StorageClass in Kubernetes?",
      [
        "To label nodes for scheduling",
        "To define network policies",
        "To enable dynamic provisioning of PersistentVolumes",
        "To set resource quotas",
      ],
      2,
      "StorageClass defines a provisioner and parameters so that PVCs referencing it trigger automatic PV creation."
    ),
    coding(
      "vs-c1",
      "Write YAML for a PersistentVolume of 5Gi with hostPath /data/app and ReadWriteOnce access, plus a PVC requesting 2Gi with the same access mode.",
      `# PersistentVolume
apiVersion: v1
kind: PersistentVolume
metadata:
  name: app-pv
spec:
  capacity:
    storage: ___
  accessModes: [___]
  hostPath:
    path: ___
---
# PersistentVolumeClaim
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: app-pvc
spec:
  accessModes: [___]
  resources:
    requests:
      storage: ___`,
      `apiVersion: v1
kind: PersistentVolume
metadata:
  name: app-pv
spec:
  capacity:
    storage: 5Gi
  accessModes: [ReadWriteOnce]
  persistentVolumeReclaimPolicy: Retain
  hostPath:
    path: /data/app
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: app-pvc
spec:
  accessModes: [ReadWriteOnce]
  resources:
    requests:
      storage: 2Gi`
    ),
  ],
};

const STATEFULSETS_TOPIC = {
  id: "statefulsets",
  title: "StatefulSets",
  courseId: "kubernetes",
  section: "core",
  prev: "volumes-storage",
  next: "daemonsets",
  introduction:
    "StatefulSets manage pods that require stable, unique identities and persistent storage — such as databases and message queues. Unlike Deployments, StatefulSets guarantee ordered pod creation/deletion and assign each pod a sticky ordinal-based name.",
  realWorldAnalogy: {
    title: "Numbered Bank Tellers",
    body:
      "A Deployment is like a pool of identical, interchangeable cashiers. A StatefulSet is like numbered bank tellers (Teller-0, Teller-1, Teller-2) where each has their own dedicated drawer (storage). If Teller-1 is out sick, their replacement inherits the exact same drawer and name.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Ordered Pod Names and DNS",
      explanation:
        "StatefulSet pods are named <statefulset-name>-<ordinal> (e.g., mysql-0, mysql-1). Each pod gets a stable DNS entry of the form <pod-name>.<headless-service>.<namespace>.svc.cluster.local, which persists through pod restarts.",
      code: `# Headless Service required for stable DNS
apiVersion: v1
kind: Service
metadata:
  name: mysql-headless
spec:
  clusterIP: None            # headless — no virtual IP
  selector:
    app: mysql
  ports:
  - port: 3306
# DNS: mysql-0.mysql-headless.default.svc.cluster.local`,
    },
    {
      step: 2,
      title: "StatefulSet with volumeClaimTemplates",
      explanation:
        "volumeClaimTemplates automatically creates a PVC for each pod using the template. Pod mysql-0 gets PVC data-mysql-0, pod mysql-1 gets data-mysql-1. PVCs are NOT deleted when pods are deleted, ensuring data durability.",
      code: `apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: mysql
spec:
  serviceName: mysql-headless   # must match headless Service name
  replicas: 3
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
        env:
        - name: MYSQL_ROOT_PASSWORD
          value: "rootpass"
        volumeMounts:
        - name: data
          mountPath: /var/lib/mysql
  volumeClaimTemplates:
  - metadata:
      name: data
    spec:
      accessModes: [ReadWriteOnce]
      resources:
        requests:
          storage: 10Gi`,
    },
    {
      step: 3,
      title: "Ordered Scaling and Updates",
      explanation:
        "StatefulSets scale pods in strict order: 0 → 1 → 2 when scaling up, 2 → 1 → 0 when scaling down. Rolling updates also proceed in reverse ordinal order. This guarantees quorum for consensus-based systems like etcd or ZooKeeper.",
      code: `# Scale up (creates mysql-3 after mysql-2 is Running)
kubectl scale statefulset mysql --replicas=4

# Scale down (deletes mysql-3 first, then mysql-2, ...)
kubectl scale statefulset mysql --replicas=2

# Check ordered rollout
kubectl get pods -l app=mysql -w

# Trigger rolling update by changing image
kubectl set image statefulset/mysql mysql=mysql:8.1`,
    },
    {
      step: 4,
      title: "When to Use StatefulSets",
      explanation:
        "Use StatefulSets for: relational databases (MySQL, PostgreSQL), NoSQL stores (MongoDB, Cassandra), message brokers (Kafka, RabbitMQ), and distributed caches (Redis Cluster). Avoid them for stateless applications — use Deployments instead.",
      code: `# Common StatefulSet use cases:
# - mysql / postgres replicas (primary + replicas)
# - kafka brokers (kafka-0, kafka-1, kafka-2)
# - zookeeper ensemble (zk-0, zk-1, zk-2)
# - redis cluster nodes

# Inspect PVCs created by volumeClaimTemplates
kubectl get pvc -l app=mysql
# NAME           STATUS   VOLUME         CAPACITY
# data-mysql-0   Bound    pvc-abc...     10Gi
# data-mysql-1   Bound    pvc-def...     10Gi`,
    },
  ],
  keyTakeaways: [
    "StatefulSet pods get stable ordinal names (<name>-0, <name>-1) and sticky DNS identities.",
    "A headless Service (clusterIP: None) is required to enable stable per-pod DNS.",
    "volumeClaimTemplates creates one PVC per pod; PVCs survive pod deletion.",
    "Pods scale and update in strict ordinal order, making StatefulSets suitable for distributed consensus systems.",
  ],
  practiceQuestions: [
    mcq(
      "sts-q1",
      "What type of Service is required to provide stable DNS for StatefulSet pods?",
      ["ClusterIP", "NodePort", "LoadBalancer", "Headless (clusterIP: None)"],
      3,
      "A headless Service (clusterIP: None) causes kube-dns to create individual A records for each StatefulSet pod."
    ),
    mcq(
      "sts-q2",
      "What happens to a StatefulSet's PVCs when the StatefulSet is deleted?",
      [
        "PVCs are deleted immediately",
        "PVCs are retained and not deleted",
        "PVCs are moved to the default namespace",
        "PVCs are archived",
      ],
      1,
      "StatefulSet PVCs are intentionally not deleted when the StatefulSet is deleted, to protect data. They must be deleted manually."
    ),
    mcq(
      "sts-q3",
      "In which order does a StatefulSet with 3 replicas scale down from 3 to 1?",
      [
        "pod-0 first, then pod-1",
        "All pods deleted simultaneously",
        "pod-2 first, then pod-1",
        "Random order",
      ],
      2,
      "StatefulSets always scale down in reverse ordinal order — the highest-numbered pod is deleted first."
    ),
    coding(
      "sts-c1",
      "Write a StatefulSet YAML named redis with 2 replicas, image redis:7, a headless service named redis-headless, and volumeClaimTemplates requesting 2Gi at /data.",
      `# Headless Service
apiVersion: v1
kind: Service
metadata:
  name: ___
spec:
  clusterIP: ___
  selector:
    app: redis
  ports:
  - port: 6379
---
# StatefulSet
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: redis
spec:
  serviceName: ___
  replicas: ___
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
        image: ___
        volumeMounts:
        - name: data
          mountPath: ___
  volumeClaimTemplates:
  - metadata:
      name: data
    spec:
      accessModes: [ReadWriteOnce]
      resources:
        requests:
          storage: ___`,
      `apiVersion: v1
kind: Service
metadata:
  name: redis-headless
spec:
  clusterIP: None
  selector:
    app: redis
  ports:
  - port: 6379
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: redis
spec:
  serviceName: redis-headless
  replicas: 2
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
        volumeMounts:
        - name: data
          mountPath: /data
  volumeClaimTemplates:
  - metadata:
      name: data
    spec:
      accessModes: [ReadWriteOnce]
      resources:
        requests:
          storage: 2Gi`
    ),
  ],
};

const DAEMONSETS_TOPIC = {
  id: "daemonsets",
  title: "DaemonSets",
  courseId: "kubernetes",
  section: "core",
  prev: "statefulsets",
  next: "jobs-cronjobs",
  introduction:
    "A DaemonSet ensures that exactly one pod runs on every (or selected) node in the cluster, automatically adding pods to new nodes as they join and removing them when nodes are removed. DaemonSets are the standard pattern for cluster-wide infrastructure components like log collectors and monitoring agents.",
  realWorldAnalogy: {
    title: "Security Guards in Every Building",
    body:
      "A DaemonSet is like a building management rule that every floor (node) must have exactly one security guard (pod). When a new floor is added to the building (new node joins), a guard is automatically assigned. Remove a floor and the guard is reassigned.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Basic DaemonSet Structure",
      explanation:
        "A DaemonSet looks similar to a Deployment but has no replicas field — the number of pods equals the number of matching nodes. The pod template is scheduled on every node that matches the optional nodeSelector.",
      code: `apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: log-collector
  namespace: monitoring
spec:
  selector:
    matchLabels:
      app: log-collector
  template:
    metadata:
      labels:
        app: log-collector
    spec:
      containers:
      - name: fluent-bit
        image: fluent/fluent-bit:2.1
        resources:
          limits:
            memory: 128Mi
            cpu: 100m`,
    },
    {
      step: 2,
      title: "Accessing Host Resources",
      explanation:
        "Log collectors and monitoring agents need to read host-level paths. hostPath volumes and tolerations (for control-plane nodes) are common in DaemonSet specs. The hostNetwork and hostPID flags give deeper access when required.",
      code: `    spec:
      tolerations:
      - key: node-role.kubernetes.io/control-plane
        operator: Exists
        effect: NoSchedule      # allow on control-plane nodes too
      volumes:
      - name: varlog
        hostPath:
          path: /var/log        # read host logs
      - name: varlibdockercontainers
        hostPath:
          path: /var/lib/docker/containers
      containers:
      - name: fluent-bit
        image: fluent/fluent-bit:2.1
        volumeMounts:
        - name: varlog
          mountPath: /var/log
          readOnly: true`,
    },
    {
      step: 3,
      title: "Limiting to Specific Nodes with nodeSelector",
      explanation:
        "Use nodeSelector or nodeAffinity to run the DaemonSet only on nodes with specific labels. This is useful for GPU monitoring agents that should only run on GPU nodes.",
      code: `    spec:
      nodeSelector:
        monitoring: enabled     # only nodes labelled monitoring=enabled

# Label a node to add it to the DaemonSet scope
kubectl label node worker-3 monitoring=enabled

# Remove label to stop the pod on that node
kubectl label node worker-3 monitoring-

# Check DaemonSet status
kubectl get daemonset log-collector -n monitoring
# DESIRED=3  CURRENT=3  READY=3  (one per matching node)`,
    },
    {
      step: 4,
      title: "Common DaemonSet Use Cases",
      explanation:
        "DaemonSets are used for: log collection (Fluentd, Fluent Bit), metrics collection (Prometheus Node Exporter, Datadog), network plugins (Calico, Flannel), storage drivers (Ceph, GlusterFS), and security scanning agents.",
      code: `# Common DaemonSets in a production cluster:
# kube-proxy         - handles iptables rules per node
# calico-node        - CNI networking plugin
# node-exporter      - Prometheus node metrics
# fluent-bit         - log shipping
# datadog-agent      - APM + metrics

# View DaemonSet pods and which node each runs on
kubectl get pods -n monitoring -o wide -l app=log-collector
# NAME                  NODE
# log-collector-abc12   worker-1
# log-collector-xyz34   worker-2`,
    },
  ],
  keyTakeaways: [
    "DaemonSets run exactly one pod per node (or per matching node subset).",
    "No replicas field — pod count is determined by the number of matching nodes.",
    "Tolerations allow DaemonSet pods to run on tainted nodes like control-plane nodes.",
    "nodeSelector or nodeAffinity restricts the DaemonSet to a subset of nodes.",
  ],
  practiceQuestions: [
    mcq(
      "ds-q1",
      "You add a new node to a cluster. What happens to a running DaemonSet?",
      [
        "Nothing changes until you manually run kubectl apply",
        "A new DaemonSet pod is automatically scheduled on the new node",
        "The DaemonSet is restarted on all nodes",
        "The DaemonSet's replica count is incremented",
      ],
      1,
      "DaemonSets automatically detect new nodes and schedule a pod on them without manual intervention."
    ),
    mcq(
      "ds-q2",
      "Which workload type is most appropriate for deploying Prometheus Node Exporter?",
      ["Deployment", "StatefulSet", "DaemonSet", "Job"],
      2,
      "Node Exporter collects metrics from each node, so it must run on every node — exactly the purpose of a DaemonSet."
    ),
    mcq(
      "ds-q3",
      "How do you allow a DaemonSet pod to also run on control-plane nodes (which are typically tainted)?",
      [
        "Set replicas to the total node count",
        "Add a toleration for the control-plane taint",
        "Use hostNetwork: true",
        "Add a nodeAffinity for master nodes",
      ],
      1,
      "Control-plane nodes have a NoSchedule taint. Adding a matching toleration to the DaemonSet spec allows pods to be scheduled there."
    ),
    coding(
      "ds-c1",
      "Write a DaemonSet YAML for a node-exporter agent (image: prom/node-exporter:v1.6.0) that runs on all nodes including control-plane nodes, exposing host /proc and /sys as read-only volumes.",
      `apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: node-exporter
  namespace: monitoring
spec:
  selector:
    matchLabels:
      app: ___
  template:
    metadata:
      labels:
        app: ___
    spec:
      tolerations:
      - key: node-role.kubernetes.io/control-plane
        operator: ___
        effect: ___
      volumes:
      - name: proc
        hostPath:
          path: ___
      - name: sys
        hostPath:
          path: ___
      containers:
      - name: node-exporter
        image: ___
        volumeMounts:
        - name: proc
          mountPath: /host/proc
          readOnly: ___
        - name: sys
          mountPath: /host/sys
          readOnly: ___`,
      `apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: node-exporter
  namespace: monitoring
spec:
  selector:
    matchLabels:
      app: node-exporter
  template:
    metadata:
      labels:
        app: node-exporter
    spec:
      tolerations:
      - key: node-role.kubernetes.io/control-plane
        operator: Exists
        effect: NoSchedule
      volumes:
      - name: proc
        hostPath:
          path: /proc
      - name: sys
        hostPath:
          path: /sys
      containers:
      - name: node-exporter
        image: prom/node-exporter:v1.6.0
        volumeMounts:
        - name: proc
          mountPath: /host/proc
          readOnly: true
        - name: sys
          mountPath: /host/sys
          readOnly: true`
    ),
  ],
};

const JOBS_CRONJOBS_TOPIC = {
  id: "jobs-cronjobs",
  title: "Jobs and CronJobs",
  courseId: "kubernetes",
  section: "core",
  prev: "daemonsets",
  next: "resource-management",
  introduction:
    "Jobs run pods to completion for finite tasks such as data migrations, batch processing, and report generation. CronJobs extend Jobs with a cron schedule, creating Job objects at specified times for recurring tasks.",
  realWorldAnalogy: {
    title: "One-Time vs Recurring Work Orders",
    body:
      "A Job is like a one-time work order given to a contractor — complete the task and go home. A CronJob is like a recurring maintenance contract — every Monday at 8 AM, send a contractor to do the same work. The contractor is replaced if they fail, and new ones are hired until the work is confirmed done.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Job Basics: completions and parallelism",
      explanation:
        "A Job's spec.completions defines how many pods must succeed. spec.parallelism controls how many run concurrently. restartPolicy must be Never or OnFailure — not Always. Failed pods are retried up to spec.backoffLimit times.",
      code: `apiVersion: batch/v1
kind: Job
metadata:
  name: db-migration
spec:
  completions: 1             # one successful pod required
  parallelism: 1             # run one at a time
  backoffLimit: 3            # retry up to 3 times on failure
  template:
    spec:
      restartPolicy: Never   # required for Jobs (not Always)
      containers:
      - name: migrator
        image: my-migrator:1.0
        command: ["python", "migrate.py"]`,
    },
    {
      step: 2,
      title: "Parallel Jobs with Multiple Completions",
      explanation:
        "Setting completions > 1 with higher parallelism enables work-queue patterns where many items are processed concurrently. Each pod processes one work item and exits successfully when done.",
      code: `apiVersion: batch/v1
kind: Job
metadata:
  name: image-processor
spec:
  completions: 10            # process 10 items total
  parallelism: 3             # 3 workers running at once
  backoffLimit: 6
  template:
    spec:
      restartPolicy: OnFailure
      containers:
      - name: processor
        image: my-processor:1.0
        env:
        - name: QUEUE_URL
          value: "sqs://my-queue"`,
    },
    {
      step: 3,
      title: "CronJob: Scheduled Recurring Jobs",
      explanation:
        "CronJob uses standard Unix cron syntax for its schedule field. It creates a new Job object at each scheduled time. spec.successfulJobsHistoryLimit and failedJobsHistoryLimit control how many finished Jobs are retained.",
      code: `apiVersion: batch/v1
kind: CronJob
metadata:
  name: db-backup
spec:
  schedule: "0 */6 * * *"   # every 6 hours (at :00)
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 1
  concurrencyPolicy: Forbid  # skip if previous is still running
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: OnFailure
          containers:
          - name: backup
            image: my-backup:1.0
            command: ["/backup.sh"]`,
    },
    {
      step: 4,
      title: "Managing Jobs and CronJobs",
      explanation:
        "Monitor Job completion with kubectl get jobs. Manually trigger a CronJob with kubectl create job --from. ConcurrencyPolicy can be Allow (default), Forbid (skip overlap), or Replace (cancel running and start new).",
      code: `# Check Job status
kubectl get jobs
# NAME           COMPLETIONS   DURATION
# db-migration   1/1           12s

# Manually trigger a CronJob immediately
kubectl create job manual-backup \\
  --from=cronjob/db-backup

# View CronJob schedule and last run
kubectl get cronjob db-backup

# Common cron expressions:
# "*/5 * * * *"      every 5 minutes
# "0 9 * * 1"        every Monday at 9am
# "0 */6 * * *"      every 6 hours
# "@daily"           once a day at midnight`,
    },
  ],
  keyTakeaways: [
    "Jobs run pods to completion; restartPolicy must be Never or OnFailure.",
    "completions and parallelism control how many pods succeed and run concurrently.",
    "CronJobs use standard cron syntax and create Job objects on schedule.",
    "concurrencyPolicy (Allow/Forbid/Replace) controls behavior when a CronJob fires while a previous Job is still running.",
  ],
  practiceQuestions: [
    mcq(
      "job-q1",
      "Which restartPolicy values are valid for a Job pod template?",
      [
        "Only Always",
        "Always or OnFailure",
        "Never or OnFailure",
        "Never only",
      ],
      2,
      "Jobs require restartPolicy of Never or OnFailure. Always is only for long-running services managed by Deployments."
    ),
    mcq(
      "job-q2",
      "A CronJob has concurrencyPolicy: Forbid. What happens if the scheduled time fires while a previous Job is still running?",
      [
        "Both Jobs run simultaneously",
        "The new Job replaces the running one",
        "The new Job is skipped",
        "An error is raised and the CronJob is paused",
      ],
      2,
      "Forbid skips the new Job creation if a previous Job from the same CronJob is still running."
    ),
    mcq(
      "job-q3",
      "What does setting completions=5 and parallelism=2 on a Job do?",
      [
        "Runs 5 pods in parallel until 2 succeed",
        "Runs 2 pods at a time until 5 total succeed",
        "Runs 2 pods and stops after 5 minutes",
        "Creates 5 Jobs each with 2 pods",
      ],
      1,
      "parallelism=2 means at most 2 pods run simultaneously; the Job keeps scheduling pods until completions=5 successful pods are counted."
    ),
    coding(
      "job-c1",
      "Write a CronJob YAML named report-generator that runs every day at midnight (cron: '0 0 * * *'), uses image reporter:2.0, command ['python', 'report.py'], restartPolicy Never, and keeps 3 successful job records.",
      `apiVersion: batch/v1
kind: CronJob
metadata:
  name: ___
spec:
  schedule: "___"
  successfulJobsHistoryLimit: ___
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: ___
          containers:
          - name: reporter
            image: ___
            command: ___`,
      `apiVersion: batch/v1
kind: CronJob
metadata:
  name: report-generator
spec:
  schedule: "0 0 * * *"
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 1
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: Never
          containers:
          - name: reporter
            image: reporter:2.0
            command: ["python", "report.py"]`
    ),
  ],
};

const RESOURCE_MANAGEMENT_TOPIC = {
  id: "resource-management",
  title: "Resource Management",
  courseId: "kubernetes",
  section: "core",
  prev: "jobs-cronjobs",
  next: "health-checks",
  introduction:
    "Kubernetes resource management uses requests (scheduling guarantees) and limits (enforcement ceilings) for CPU and memory on each container. Namespace-level ResourceQuota and LimitRange objects enforce aggregate and default constraints across teams.",
  realWorldAnalogy: {
    title: "Office Space Booking",
    body:
      "Requests are like reserving a desk — the scheduler guarantees you that space. Limits are like the maximum occupancy sign — you cannot exceed it or you get evicted (OOMKilled for memory). ResourceQuota is the total office capacity policy that prevents any single team from booking every desk.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Requests vs Limits",
      explanation:
        "spec.resources.requests tells the scheduler what the container needs; the node must have at least this much available. spec.resources.limits is the hard ceiling — exceeding the memory limit causes OOMKilled; exceeding CPU limit causes CPU throttling (not eviction).",
      code: `spec:
  containers:
  - name: app
    image: my-app:1.0
    resources:
      requests:
        memory: "128Mi"      # scheduler reserves this
        cpu: "250m"          # 250 millicores = 0.25 CPU
      limits:
        memory: "256Mi"      # OOMKilled if exceeded
        cpu: "500m"          # throttled if exceeded (not killed)`,
    },
    {
      step: 2,
      title: "CPU Units and Memory Units",
      explanation:
        "CPU is expressed in millicores (m): 1000m = 1 full CPU core. Memory uses standard SI suffixes: Ki (kibibyte), Mi (mebibyte), Gi (gibibyte). Always set both requests and limits to avoid unbounded resource consumption.",
      code: `# CPU examples
# 100m  = 0.1 CPU core (10% of one core)
# 500m  = 0.5 CPU core
# 1000m = 1 CPU core
# 2     = 2 CPU cores (no 'm' means whole cores)

# Memory examples
# 64Mi  = 64 mebibytes (~67 MB)
# 256Mi = 256 mebibytes (~268 MB)
# 1Gi   = 1 gibibyte   (~1.07 GB)

# Check node allocatable capacity
kubectl describe node worker-1 | grep -A5 Allocatable`,
    },
    {
      step: 3,
      title: "ResourceQuota — Namespace-Level Limits",
      explanation:
        "ResourceQuota restricts total resource consumption in a namespace. It can cap CPU, memory, and object counts (pods, services, PVCs). Teams must set requests/limits on their pods when a ResourceQuota is active.",
      code: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: team-quota
  namespace: team-a
spec:
  hard:
    requests.cpu: "4"          # max 4 CPUs requested in namespace
    requests.memory: 8Gi
    limits.cpu: "8"
    limits.memory: 16Gi
    pods: "20"                 # max 20 pods
    persistentvolumeclaims: "10"`,
    },
    {
      step: 4,
      title: "LimitRange — Default Requests and Limits",
      explanation:
        "LimitRange sets default requests/limits for containers that don't specify them, and enforces min/max bounds. This prevents accidentally creating pods with no resource constraints, which can destabilize nodes.",
      code: `apiVersion: v1
kind: LimitRange
metadata:
  name: default-limits
  namespace: team-a
spec:
  limits:
  - type: Container
    default:                   # applied if container has no limits
      cpu: "200m"
      memory: "128Mi"
    defaultRequest:            # applied if container has no requests
      cpu: "100m"
      memory: "64Mi"
    max:
      cpu: "2"                 # no container can request > 2 CPUs
      memory: "1Gi"`,
    },
  ],
  keyTakeaways: [
    "Requests are scheduling guarantees; limits are hard enforcement ceilings.",
    "Exceeding memory limit causes OOMKilled; exceeding CPU limit causes throttling.",
    "ResourceQuota enforces aggregate CPU, memory, and object count limits per namespace.",
    "LimitRange sets default requests/limits and min/max bounds for containers in a namespace.",
  ],
  practiceQuestions: [
    mcq(
      "rm-q1",
      "What happens when a container exceeds its memory limit?",
      [
        "The pod is moved to another node",
        "The container is CPU-throttled",
        "The container is OOMKilled and restarted",
        "The namespace quota is reduced",
      ],
      2,
      "Kubernetes sends a SIGKILL to the container process when it exceeds the memory limit, resulting in an OOMKilled status."
    ),
    mcq(
      "rm-q2",
      "How many millicores is equivalent to 0.5 CPU cores?",
      ["50m", "500m", "5000m", "0.5m"],
      1,
      "1 CPU core = 1000 millicores, so 0.5 CPU = 500m."
    ),
    mcq(
      "rm-q3",
      "A namespace has a ResourceQuota active. A developer deploys a pod with no resource requests specified. What happens?",
      [
        "The pod runs with no limits applied",
        "The pod is scheduled with default requests from LimitRange (if present), or rejected",
        "The ResourceQuota is automatically updated",
        "The pod is scheduled on the node with the most free memory",
      ],
      1,
      "When a ResourceQuota is active, pods must specify requests. If a LimitRange with defaultRequest exists, those are applied automatically; otherwise the pod is rejected."
    ),
    coding(
      "rm-c1",
      "Write a ResourceQuota YAML for namespace dev-team that limits total CPU requests to 2 cores, memory requests to 4Gi, and maximum 10 pods.",
      `apiVersion: v1
kind: ResourceQuota
metadata:
  name: ___
  namespace: ___
spec:
  hard:
    requests.cpu: "___"
    requests.memory: ___
    pods: "___"`,
      `apiVersion: v1
kind: ResourceQuota
metadata:
  name: dev-quota
  namespace: dev-team
spec:
  hard:
    requests.cpu: "2"
    requests.memory: 4Gi
    limits.cpu: "4"
    limits.memory: 8Gi
    pods: "10"`
    ),
  ],
};

const HEALTH_CHECKS_TOPIC = {
  id: "health-checks",
  title: "Health Checks and Probes",
  courseId: "kubernetes",
  section: "core",
  prev: "resource-management",
  next: "networking-basics",
  introduction:
    "Kubernetes probes let the kubelet automatically detect and respond to unhealthy containers. The three probe types — liveness, readiness, and startup — serve different purposes and work together to ensure traffic only reaches ready pods and stuck containers are automatically restarted.",
  realWorldAnalogy: {
    title: "Restaurant Staff Health Checks",
    body:
      "A liveness probe is like a manager checking if a chef is still conscious — if not, call a replacement. A readiness probe is like checking if the chef has all ingredients ready before seating customers at their table. A startup probe is like giving a new chef extra time to set up their station before the regular checks begin.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Liveness Probe — Restart Stuck Containers",
      explanation:
        "The liveness probe checks if the container is still alive. If it fails consecutively (failureThreshold times), kubelet kills and restarts the container. Use it to detect deadlocks or infinite loops that don't crash the process.",
      code: `livenessProbe:
  httpGet:
    path: /healthz
    port: 8080
  initialDelaySeconds: 10    # wait before first probe
  periodSeconds: 10          # check every 10s
  failureThreshold: 3        # restart after 3 failures
  successThreshold: 1        # 1 success clears failure count`,
    },
    {
      step: 2,
      title: "Readiness Probe — Remove from Service",
      explanation:
        "The readiness probe checks if the container is ready to serve traffic. If it fails, the pod's IP is removed from all Service Endpoints — no traffic is routed to it. The pod is NOT restarted. Once it passes again, traffic resumes.",
      code: `readinessProbe:
  httpGet:
    path: /ready
    port: 8080
  initialDelaySeconds: 5
  periodSeconds: 5
  failureThreshold: 3
  successThreshold: 1
# Pod remains Running but traffic is suspended when probe fails
# Useful for: DB connection pools warming up, cache loading`,
    },
    {
      step: 3,
      title: "Startup Probe — Slow-Starting Containers",
      explanation:
        "The startup probe disables liveness and readiness probes until it succeeds. This prevents fast-cycling restarts during slow application startup (e.g., JVM warmup, data loading). Once the startup probe succeeds, normal probing takes over.",
      code: `startupProbe:
  httpGet:
    path: /healthz
    port: 8080
  failureThreshold: 30       # allow up to 30 * 10s = 300s startup
  periodSeconds: 10
# While startupProbe is running, liveness/readiness are paused
# After first success, startupProbe stops and others activate`,
    },
    {
      step: 4,
      title: "All Three Probes Together",
      explanation:
        "A complete production pod spec combines all three probes. The startup probe guards slow initialization, readiness controls traffic routing, and liveness recovers from stuck states.",
      code: `spec:
  containers:
  - name: app
    image: my-java-app:2.0
    ports:
    - containerPort: 8080
    startupProbe:
      httpGet:
        path: /healthz
        port: 8080
      failureThreshold: 30
      periodSeconds: 10
    readinessProbe:
      httpGet:
        path: /ready
        port: 8080
      initialDelaySeconds: 5
      periodSeconds: 5
      failureThreshold: 3
    livenessProbe:
      httpGet:
        path: /healthz
        port: 8080
      initialDelaySeconds: 15
      periodSeconds: 10
      failureThreshold: 3`,
    },
  ],
  keyTakeaways: [
    "Liveness probes restart containers that are alive but stuck (deadlock, infinite loop).",
    "Readiness probes remove pods from Service endpoints without restarting them.",
    "Startup probes allow slow-starting containers extra time before liveness/readiness begin.",
    "Probes support three mechanisms: httpGet, exec (command), and tcpSocket.",
  ],
  practiceQuestions: [
    mcq(
      "hc-q1",
      "A pod's readiness probe starts failing. What does Kubernetes do?",
      [
        "Restarts the container immediately",
        "Removes the pod from Service endpoints but keeps it running",
        "Deletes the pod and creates a new one",
        "Sends an alert but takes no action",
      ],
      1,
      "Readiness probe failure removes the pod from the Service's endpoint list so no new traffic reaches it, but the container is NOT restarted."
    ),
    mcq(
      "hc-q2",
      "Which probe type is best for a Java application that takes 2 minutes to fully start?",
      [
        "livenessProbe with a long initialDelaySeconds",
        "readinessProbe with failureThreshold: 24",
        "startupProbe with high failureThreshold and periodSeconds",
        "No probe — let the container start naturally",
      ],
      2,
      "startupProbe with failureThreshold * periodSeconds >= startup duration prevents premature liveness restarts during slow initialization."
    ),
    mcq(
      "hc-q3",
      "What does an exec probe do?",
      [
        "Runs an HTTP GET against a path",
        "Opens a TCP connection to a port",
        "Executes a command inside the container; exit code 0 = success",
        "Sends a gRPC health check request",
      ],
      2,
      "An exec probe runs a shell command inside the container. Exit code 0 is treated as success; any non-zero exit code is a failure."
    ),
    coding(
      "hc-c1",
      "Write a complete Pod spec for app:my-web (port 8080) with: startupProbe (GET /healthz, failureThreshold 12, period 10s), readinessProbe (GET /ready, period 5s, failureThreshold 3), livenessProbe (GET /healthz, period 10s, failureThreshold 3).",
      `apiVersion: v1
kind: Pod
metadata:
  name: my-web
spec:
  containers:
  - name: web
    image: my-web:1.0
    ports:
    - containerPort: ___
    startupProbe:
      httpGet:
        path: ___
        port: ___
      failureThreshold: ___
      periodSeconds: ___
    readinessProbe:
      httpGet:
        path: ___
        port: ___
      periodSeconds: ___
      failureThreshold: ___
    livenessProbe:
      httpGet:
        path: ___
        port: ___
      periodSeconds: ___
      failureThreshold: ___`,
      `apiVersion: v1
kind: Pod
metadata:
  name: my-web
spec:
  containers:
  - name: web
    image: my-web:1.0
    ports:
    - containerPort: 8080
    startupProbe:
      httpGet:
        path: /healthz
        port: 8080
      failureThreshold: 12
      periodSeconds: 10
    readinessProbe:
      httpGet:
        path: /ready
        port: 8080
      initialDelaySeconds: 5
      periodSeconds: 5
      failureThreshold: 3
    livenessProbe:
      httpGet:
        path: /healthz
        port: 8080
      initialDelaySeconds: 15
      periodSeconds: 10
      failureThreshold: 3`
    ),
  ],
};

const NETWORKING_BASICS_TOPIC = {
  id: "networking-basics",
  title: "Kubernetes Networking Basics",
  courseId: "kubernetes",
  section: "core",
  prev: "health-checks",
  next: "ingress",
  introduction:
    "Kubernetes implements a flat networking model where every pod gets a unique IP and any pod can communicate with any other pod without NAT. Service discovery is provided by kube-dns through predictable DNS names and environment variables.",
  realWorldAnalogy: {
    title: "Company Office with Internal Directory",
    body:
      "Every employee (pod) has a direct phone extension (pod IP). The company directory (kube-dns) lets you call by name instead of memorizing numbers. If someone moves desks (pod restarts with new IP), the directory is updated automatically and their name still works.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Pod-to-Pod Networking",
      explanation:
        "Every pod gets a cluster-unique IP from the pod CIDR range. Pods can talk directly to each other using these IPs — no NAT or port mapping required. CNI plugins (Calico, Flannel, Cilium) implement this flat network across nodes.",
      code: `# Check pod IPs
kubectl get pods -o wide
# NAME          IP             NODE
# frontend-abc  10.244.1.5    worker-1
# backend-xyz   10.244.2.8    worker-2

# From frontend pod, reach backend directly
# curl http://10.244.2.8:8080

# Pod IPs are ephemeral — use Services for stable addressing
# Services maintain stable IPs even as pods are replaced`,
    },
    {
      step: 2,
      title: "kube-dns and Cluster DNS",
      explanation:
        "kube-dns (or CoreDNS) runs as a Deployment in kube-system and provides DNS resolution for all Services. The fully qualified domain name (FQDN) for a Service is: <service-name>.<namespace>.svc.cluster.local. Within the same namespace, just the service name is enough.",
      code: `# FQDN format:
# <service>.<namespace>.svc.cluster.local

# Same namespace - short name works
curl http://my-api                          # same namespace

# Cross-namespace - need namespace in name
curl http://my-api.production               # or
curl http://my-api.production.svc.cluster.local

# Headless Service (StatefulSet) per-pod DNS:
# pod-0.my-headless.namespace.svc.cluster.local

# Check DNS from inside a pod
kubectl exec -it my-pod -- nslookup my-api`,
    },
    {
      step: 3,
      title: "Service Discovery via Environment Variables",
      explanation:
        "When a pod starts, Kubernetes injects environment variables for each Service in the same namespace following the pattern <SERVICE_NAME>_SERVICE_HOST and <SERVICE_NAME>_SERVICE_PORT. DNS is preferred because env vars are only set for Services that existed when the pod started.",
      code: `# Kubernetes injects these env vars into every pod:
# MY_API_SERVICE_HOST=10.96.45.22
# MY_API_SERVICE_PORT=80

# View injected service env vars inside a pod
kubectl exec my-pod -- env | grep _SERVICE_

# DNS lookup from inside a running pod
kubectl exec -it debug-pod -- sh -c \\
  "nslookup kubernetes.default.svc.cluster.local"
# Result: Address: 10.96.0.1  (ClusterIP of kubernetes service)`,
    },
    {
      step: 4,
      title: "Network Policies for Traffic Control",
      explanation:
        "By default all pods can communicate freely. NetworkPolicy objects restrict ingress/egress traffic using pod selectors and namespace selectors. CNI plugins must support NetworkPolicy (Calico, Cilium do; Flannel alone does not).",
      code: `# Deny all ingress to pods with app=backend
# except from pods with app=frontend
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-frontend-only
spec:
  podSelector:
    matchLabels:
      app: backend
  policyTypes: [Ingress]
  ingress:
  - from:
    - podSelector:
        matchLabels:
          app: frontend`,
    },
  ],
  keyTakeaways: [
    "Every pod gets a unique cluster IP; pods communicate directly without NAT.",
    "kube-dns resolves <service>.<namespace>.svc.cluster.local to the Service's ClusterIP.",
    "DNS is the preferred service discovery mechanism over injected environment variables.",
    "NetworkPolicy restricts pod-to-pod traffic but requires a compatible CNI plugin.",
  ],
  practiceQuestions: [
    mcq(
      "net-q1",
      "What is the FQDN for a Service named payments in the billing namespace?",
      [
        "payments.billing.cluster.local",
        "billing.payments.svc.cluster.local",
        "payments.billing.svc.cluster.local",
        "payments.svc.billing.cluster.local",
      ],
      2,
      "The FQDN pattern is <service>.<namespace>.svc.cluster.local — so payments.billing.svc.cluster.local."
    ),
    mcq(
      "net-q2",
      "A newly deployed pod cannot resolve a Service that was created after the pod started, using environment variable service discovery. Why?",
      [
        "Environment variables are refreshed every 5 minutes",
        "Service environment variables are only injected at pod start time",
        "The Service must be in the same namespace",
        "Environment variable discovery requires a ConfigMap",
      ],
      1,
      "Kubernetes injects Service environment variables only when the pod starts. Services created after the pod started are not in the env vars. Use DNS instead."
    ),
    mcq(
      "net-q3",
      "Which component provides DNS resolution inside a Kubernetes cluster?",
      ["kube-proxy", "etcd", "CoreDNS (kube-dns)", "kubelet"],
      2,
      "CoreDNS runs as a Deployment in the kube-system namespace and serves DNS for all Services and pods in the cluster."
    ),
    coding(
      "net-c1",
      "Write the kubectl commands to: (1) get all pod IPs, (2) exec into a pod named debug-pod and run nslookup for a service named order-svc in namespace shop, (3) check what service env vars are injected in debug-pod.",
      `# 1. Get pod IPs
kubectl ___

# 2. DNS lookup for cross-namespace service
kubectl exec -it debug-pod -- ___

# 3. List service environment variables in debug-pod
kubectl exec debug-pod -- ___`,
      `# 1. Get pod IPs
kubectl get pods -o wide

# 2. DNS lookup for cross-namespace service
kubectl exec -it debug-pod -- nslookup order-svc.shop.svc.cluster.local

# 3. List service environment variables in debug-pod
kubectl exec debug-pod -- env | grep _SERVICE_`
    ),
  ],
};

const INGRESS_TOPIC = {
  id: "ingress",
  title: "Ingress",
  courseId: "kubernetes",
  section: "core",
  prev: "networking-basics",
  next: null,
  introduction:
    "Ingress is a Kubernetes API object that manages external HTTP/HTTPS access to services, providing URL-based routing, host-based virtual hosting, and TLS termination through a single external entry point. An Ingress Controller (typically nginx) must be deployed to process Ingress resources.",
  realWorldAnalogy: {
    title: "Shopping Mall Directory and Entrance",
    body:
      "An Ingress is like a mall entrance with a directory. One front door (single LoadBalancer IP) receives all visitors. The directory (path rules) directs shoppers: 'Electronics is on floor 2 (/api → api-service), Food Court is floor 1 (/ → frontend-service)'. The security desk (TLS) checks credentials before letting anyone in.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Ingress Controller Setup",
      explanation:
        "Ingress resources alone do nothing — an Ingress Controller must be running in the cluster to process them. nginx-ingress is the most common choice. It runs as a Deployment with a LoadBalancer Service to receive external traffic.",
      code: `# Install nginx ingress controller (using Helm)
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
helm install ingress-nginx ingress-nginx/ingress-nginx \\
  --namespace ingress-nginx --create-namespace

# Verify controller is running
kubectl get pods -n ingress-nginx
kubectl get svc -n ingress-nginx   # shows EXTERNAL-IP`,
    },
    {
      step: 2,
      title: "Path-Based Routing",
      explanation:
        "A single Ingress resource can route different URL paths to different backend Services. pathType: Prefix matches any path starting with the prefix; pathType: Exact requires an exact match.",
      code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: app-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  ingressClassName: nginx
  rules:
  - http:
      paths:
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: api-svc
            port:
              number: 80
      - path: /
        pathType: Prefix
        backend:
          service:
            name: frontend-svc
            port:
              number: 80`,
    },
    {
      step: 3,
      title: "Host-Based Routing",
      explanation:
        "The host field in an Ingress rule matches the HTTP Host header, enabling virtual hosting where different domains route to different services using the same external IP address.",
      code: `spec:
  ingressClassName: nginx
  rules:
  - host: api.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: api-svc
            port:
              number: 80
  - host: app.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: frontend-svc
            port:
              number: 80`,
    },
    {
      step: 4,
      title: "TLS Termination",
      explanation:
        "Add a tls section referencing a kubernetes.io/tls Secret to enable HTTPS. The Ingress Controller handles TLS termination and forwards plain HTTP to backend Services. cert-manager can automate certificate provisioning via Let's Encrypt.",
      code: `# Create TLS secret from cert files
kubectl create secret tls my-tls-secret \\
  --cert=tls.crt --key=tls.key

# Ingress with TLS
spec:
  ingressClassName: nginx
  tls:
  - hosts:
    - api.example.com
    - app.example.com
    secretName: my-tls-secret   # TLS cert covering both hosts
  rules:
  - host: api.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: api-svc
            port:
              number: 80
# HTTP → HTTPS redirect is automatic with nginx annotation:
# nginx.ingress.kubernetes.io/ssl-redirect: "true"`,
    },
  ],
  keyTakeaways: [
    "Ingress requires an Ingress Controller (e.g., nginx) to process Ingress resources.",
    "Path-based routing directs different URL paths to different backend Services.",
    "Host-based routing enables virtual hosting — different domains share one external IP.",
    "TLS termination is configured via a tls section referencing a kubernetes.io/tls Secret.",
  ],
  practiceQuestions: [
    mcq(
      "ing-q1",
      "What must be deployed in addition to Ingress resources for them to work?",
      [
        "A LoadBalancer Service in each namespace",
        "An Ingress Controller",
        "A NetworkPolicy",
        "A headless Service",
      ],
      1,
      "Ingress resources are just configuration objects. An Ingress Controller (like nginx-ingress) is the actual component that reads and enforces them."
    ),
    mcq(
      "ing-q2",
      "You want traffic to api.company.com to go to api-service and app.company.com to go to web-service using one LoadBalancer IP. Which Ingress feature do you use?",
      ["Path-based routing", "Host-based routing", "TLS routing", "ExternalName routing"],
      1,
      "Host-based routing uses the HTTP Host header to differentiate traffic destined for different domains, routing each to its respective backend service."
    ),
    mcq(
      "ing-q3",
      "Which Secret type is required for Ingress TLS termination?",
      ["Opaque", "kubernetes.io/dockerconfigjson", "kubernetes.io/tls", "kubernetes.io/service-account-token"],
      2,
      "kubernetes.io/tls Secrets hold tls.crt and tls.key fields that the Ingress Controller reads to configure TLS."
    ),
    coding(
      "ing-c1",
      "Write a complete Ingress YAML with: class nginx, TLS for host store.example.com using secret store-tls, path / → frontend-svc:80, path /api → api-svc:8080.",
      `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: store-ingress
spec:
  ingressClassName: ___
  tls:
  - hosts:
    - ___
    secretName: ___
  rules:
  - host: ___
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: ___
            port:
              number: ___
      - path: ___
        pathType: Prefix
        backend:
          service:
            name: ___
            port:
              number: ___`,
      `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: store-ingress
  annotations:
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  ingressClassName: nginx
  tls:
  - hosts:
    - store.example.com
    secretName: store-tls
  rules:
  - host: store.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: frontend-svc
            port:
              number: 80
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: api-svc
            port:
              number: 8080`
    ),
  ],
};

const K8S_CORE_REGISTRY = {
  "kubernetes::core::services": SERVICES_TOPIC,
  "kubernetes::core::labels-selectors": LABELS_SELECTORS_TOPIC,
  "kubernetes::core::configmaps": CONFIGMAPS_TOPIC,
  "kubernetes::core::secrets": SECRETS_TOPIC,
  "kubernetes::core::volumes-storage": VOLUMES_STORAGE_TOPIC,
  "kubernetes::core::statefulsets": STATEFULSETS_TOPIC,
  "kubernetes::core::daemonsets": DAEMONSETS_TOPIC,
  "kubernetes::core::jobs-cronjobs": JOBS_CRONJOBS_TOPIC,
  "kubernetes::core::resource-management": RESOURCE_MANAGEMENT_TOPIC,
  "kubernetes::core::health-checks": HEALTH_CHECKS_TOPIC,
  "kubernetes::core::networking-basics": NETWORKING_BASICS_TOPIC,
  "kubernetes::core::ingress": INGRESS_TOPIC,
};

export function getK8sCoreContent(courseId, section, topicId) {
  return K8S_CORE_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
