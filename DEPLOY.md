# Deployment Guide — DevPath Learning Platform

No manual commands needed. Pick the option that fits your setup.

---

## Option 1 — Netlify + Railway (Recommended — Free, No installs)

### Step 1 — Deploy Spring Boot API to Railway

1. Go to **https://railway.app** → "New Project" → "Deploy from GitHub repo"
2. Select this repository → choose the **`spring-api`** folder as the root
3. Railway auto-detects Maven and runs `mvn package` + starts the JAR
4. After deploy, copy the public URL (e.g. `https://devpath-api.up.railway.app`)
5. In Railway → Variables, add:
   ```
   CORS_ORIGINS=https://your-site.netlify.app
   ```

### Step 2 — Deploy React to Netlify

1. Go to **https://netlify.com** → "Add new site" → "Import from Git"
2. Select this repository — Netlify reads `netlify.toml` automatically
3. In **Site settings → Environment variables**, add:
   ```
   REACT_APP_API_URL = https://devpath-api.up.railway.app
   ```
4. Trigger a new deploy — done. Your site is live at `https://your-site.netlify.app`

---

## Option 2 — Vercel (React) + Railway (Spring Boot)

Same as Option 1, but use Vercel instead of Netlify for the frontend.

1. Go to **https://vercel.com** → "New Project" → import the repo
2. Vercel reads `vercel.json` automatically
3. Add environment variable: `REACT_APP_API_URL = https://devpath-api.up.railway.app`
4. Deploy

---

## Option 3 — Render (Both services, one platform)

1. **Spring Boot**: render.com → "New Web Service" → connect repo → set root to `spring-api/`
   - Build: `mvn clean package -DskipTests`
   - Start: `java -jar target/devpath-api-1.0.0.jar`
   - Add env var: `CORS_ORIGINS=https://your-app.onrender.com`

2. **React**: render.com → "New Static Site" → connect same repo
   - Build: `npm run build`
   - Publish: `build`
   - Add env var: `REACT_APP_API_URL=https://your-api.onrender.com`

---

## Option 4 — Rancher / Kubernetes

Since you're using Rancher, deploy using the Kubernetes manifests below.

### Prerequisites
- A container registry (Docker Hub, GitHub Container Registry, or Harbor)
- `kubectl` configured for your Rancher cluster

### Step 1 — Build and push images

```bash
# Spring Boot API
cd spring-api
docker build -t your-registry/devpath-api:latest .
docker push your-registry/devpath-api:latest

# React frontend
cd ..
docker build -f Dockerfile.frontend -t your-registry/devpath-frontend:latest .
docker push your-registry/devpath-frontend:latest
```

### Step 2 — Apply Kubernetes manifests

Create `k8s/deployment.yml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: devpath-api
spec:
  replicas: 1
  selector:
    matchLabels:
      app: devpath-api
  template:
    metadata:
      labels:
        app: devpath-api
    spec:
      containers:
        - name: devpath-api
          image: your-registry/devpath-api:latest
          ports:
            - containerPort: 8080
          env:
            - name: CORS_ORIGINS
              value: "https://devpath.your-domain.com"
---
apiVersion: v1
kind: Service
metadata:
  name: devpath-api
spec:
  selector:
    app: devpath-api
  ports:
    - port: 80
      targetPort: 8080
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: devpath-frontend
spec:
  replicas: 1
  selector:
    matchLabels:
      app: devpath-frontend
  template:
    metadata:
      labels:
        app: devpath-frontend
    spec:
      containers:
        - name: devpath-frontend
          image: your-registry/devpath-frontend:latest
          ports:
            - containerPort: 3000
          env:
            - name: REACT_APP_API_URL
              value: "https://api.your-domain.com"
---
apiVersion: v1
kind: Service
metadata:
  name: devpath-frontend
spec:
  selector:
    app: devpath-frontend
  ports:
    - port: 80
      targetPort: 3000
  type: LoadBalancer
```

```bash
kubectl apply -f k8s/deployment.yml
```

In Rancher UI: Workloads → Import YAML → paste the manifest above.

---

## Environment Variables Reference

| Variable | Where to set | Example |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Netlify / Vercel / build env | `https://devpath-api.up.railway.app` |
| `CORS_ORIGINS` | Railway / Render / K8s env | `https://your-site.netlify.app` |
| `PORT` | Set automatically by Railway/Render | `8080` |

**Local development** — no env vars needed. Defaults to `http://localhost:8080`.

---

## Quick Test After Deploy

```bash
# Check API is up
curl https://your-api.up.railway.app/api/health

# Expected:
# {"status":"UP","service":"DevPath Sample API","version":"1.0.0",...}
```

Then open your frontend URL → click **API Lab** in the navbar → the status dot should turn green.
