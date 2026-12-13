# KubeDock — Docker & Kubernetes Web Application

A lightweight static web application showcasing containerization with **Docker** (`nginx:alpine`), publishing to **Docker Hub**, and orchestration on **Kubernetes** with 3 Pod replicas exposed via a `NodePort` Service.

---

## Team Members & Responsibilities
| Member | Role |
| :--- | :--- |
| **Mohamed Hassanien** | Frontend Web Application (`HTML/CSS/JS`) & `Dockerfile` |
| **Omar Ahmed** | Docker Image Build & Docker Hub Publishing |
| **Abd_Alrahman Nabil** | Kubernetes `Deployment` (3 Replicas) & `Service` Configuration |

---

## Project Links
* **GitHub Repository:** [github.com/ma7mdhassanien/kubedock-project](https://github.com/ma7mdhassanien/kubedock-project)
* **Docker Hub Image:** [hub.docker.com/r/omartheghost/kubedock-project](https://hub.docker.com/r/omartheghost/kubedock-project) (`omartheghost/kubedock-project:1.0`)

---

## Project Structure
```text
kubedock-project/
├── index.html          # Main web application page
├── style.css           # Application styling
├── script.js           # Interactive 3-Pod Round-Robin simulator
├── Dockerfile          # Nginx Alpine container configuration
├── .dockerignore       # Files excluded from the Docker build context
├── deployment.yaml     # Kubernetes Deployment (3 replicas)
├── service.yaml        # Kubernetes NodePort Service (port 30080)
└── README.md           # Project documentation
```

---

## 1. Run with Docker

### Option A: Pull directly from Docker Hub
```bash
docker pull omartheghost/kubedock-project:1.0
docker run -d -p 8080:80 --name kubedock-container omartheghost/kubedock-project:1.0
```

### Option B: Build locally
```bash
docker build -t kubedock-project:1.0 .
docker run -d -p 8080:80 --name kubedock-container kubedock-project:1.0
```
Open your browser at: `http://localhost:8080`

---

## 2. Deploy on Kubernetes

Apply the Deployment and Service manifests:
```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

Verify that all 3 Pods and the Service are running:
```bash
kubectl get pods
kubectl get svc
```

Access the application:
* **Docker Desktop / Local Cluster:** `http://localhost:30080`
* **Minikube:**
  ```bash
  minikube service my-website-service
  ```
