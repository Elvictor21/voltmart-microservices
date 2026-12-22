# VoltMart — Microservices E-Commerce Platform

VoltMart is a containerised e-commerce application built with a microservices architecture. It separates the customer-facing React frontend, API Gateway, Product Service, and Cart Service into independently buildable and deployable components.

The project demonstrates end-to-end application delivery and DevOps practices, including Docker image builds, Kubernetes/OpenShift manifests, automated testing, CI/CD pipelines, and deployment to an AWS EC2 environment.

![VoltMart Microservices Architecture](./voltmart-microservices.png)

## Project highlights

- Microservices architecture using React, Node.js, and Express.
- MongoDB-backed shopping cart service.
- Separate Dockerfiles for the frontend and each backend service.
- Kubernetes/OpenShift deployment and service manifests.
- GitHub Actions workflow for automated testing and image delivery.
- Successful deployment of the application to AWS EC2 through the project's build-and-deploy pipeline.

## Architecture

~~~mermaid
flowchart TD
    Customer[Customer] --> Frontend[React Frontend]
    Frontend --> Gateway[API Gateway]
    Gateway --> Product[Product Service]
    Gateway --> Cart[Cart Service]
    Cart --> Product
    Cart --> Mongo[(MongoDB)]
~~~

The frontend sends API requests through the API Gateway. The gateway routes requests to the Product Service and Cart Service. The Cart Service communicates with the Product Service to validate product information and stores cart data in MongoDB.

## Technology stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Axios, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Containers | Docker |
| Orchestration and deployment manifests | Kubernetes, Red Hat OpenShift |
| Cloud deployment | AWS EC2 |
| CI/CD | GitHub Actions and the project's deployment pipeline |
| Container registry | Quay.io |
| Testing | Jest, Supertest |
| Automation | Python |

## Repository structure

The structure below reflects the files and directories currently present in this repository. Dependency lockfiles and application source files are included to make the layout easier to understand.

~~~text
voltmart-microservices/
├── .github/
│   └── workflows/
│       └── cart-service-ci.yml       # Cart Service CI/CD workflow
├── .gitignore
├── README.md
├── apiGateway/
│   ├── .dockerignore
│   ├── Dockerfile                    # API Gateway container image
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── cart_service/
│   ├── .dockerignore
│   ├── Dockerfile                    # Cart Service container image
│   ├── model/
│   │   └── cart.js
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   └── tests/
│       └── server.test.js            # Cart Service API tests
├── frontend/
│   └── my-react-app/
│       ├── .dockerignore
│       ├── .gitignore
│       ├── Dockerfile                # Multi-stage frontend image
│       ├── nginx.conf                # Nginx web-server configuration
│       ├── package.json
│       ├── package-lock.json
│       ├── index.html
│       ├── vite.config.js
│       ├── tailwind.config.js
│       ├── postcss.config.js
│       ├── eslint.config.js
│       └── src/
│           ├── assets/
│           ├── components/
│           ├── context/
│           ├── data/
│           ├── pages/
│           ├── services/
│           ├── App.jsx
│           ├── App.css
│           ├── index.css
│           └── main.jsx
├── k8s/
│   ├── api-gateway.yaml              # API Gateway workload/service/route
│   ├── cart-service.yaml             # Cart Service workload/service/route
│   ├── cart-service-test.yaml        # Cart Service test deployment
│   ├── product-service.yaml          # Product Service workload/service
│   └── voltmart-frontend.yaml        # Frontend workload/service/route
├── product_service/
│   ├── .dockerignore
│   ├── Dockerfile                    # Product Service container image
│   ├── package.json
│   ├── package-lock.json
│   ├── products.js
│   └── server.js
├── script/
│   └── update_cart_image.py          # Updates the Cart Service image reference
└── voltmart-microservices.png        # Architecture/project image
~~~

### Important DevOps files

| File or directory | What it does |
|---|---|
| **Dockerfile** in each service directory | Defines how that component is packaged into a Docker image. |
| **.dockerignore** in each build context | Excludes unnecessary files from Docker build contexts. |
| **k8s/** | Stores Kubernetes/OpenShift YAML resources used to describe application workloads and networking. |
| **.github/workflows/cart-service-ci.yml** | Automates Cart Service checks and image publishing when its configured events run. |
| **cart_service/tests/server.test.js** | Contains automated Cart Service API tests. |
| **script/update_cart_image.py** | Automates updating the Cart Service image reference in its Kubernetes manifest. |
| **frontend/my-react-app/nginx.conf** | Configures Nginx to serve the production frontend container. |
| **package-lock.json** | Locks dependency versions for repeatable npm installs. |

## Application components

### Frontend

A React application built with Vite. It provides the shopping interface and communicates with the backend through the API Gateway.

The frontend API base URL is configurable through the Vite environment variable:

~~~env
VITE_API_URL=http://localhost:3000/api
~~~

### API Gateway

An Express service that provides a single API entry point for the frontend and forwards requests to backend services.

- Default port: 3000
- Uses PRODUCT_SERVICE_URL to locate the Product Service.
- Uses CART_SERVICE_URL to locate the Cart Service.

### Product Service

An Express service responsible for the product catalogue.

- Default port: 3001
- Provides product listing, featured product, and individual product endpoints.
- Product data is currently maintained in the service's product data module.

### Cart Service

An Express service responsible for shopping cart operations. It uses MongoDB through Mongoose and communicates with the Product Service to validate product information.

- Default port: 3002
- Supports retrieving and modifying customer carts.
- Provides a health-check endpoint at /health.
- Uses environment variables for MongoDB connection settings and the Product Service URL.

The Cart Service configuration includes PORT, MONGO_USERNAME, MONGO_PASSWORD, MONGO_HOST, MONGO_PORT, MONGO_DATABASE, and PRODUCT_SERVICE_URL. Supply credentials securely through environment configuration or a Kubernetes/OpenShift Secret. Never commit real credentials.

## Local development

### Prerequisites

- Git
- Node.js 22 and npm
- MongoDB
- Docker (optional, for container builds)

### 1. Clone the repository

~~~bash
git clone https://github.com/Elvictor21/voltmart-microservices.git
cd voltmart-microservices
~~~

### 2. Start the backend services

Start MongoDB and configure the Cart Service environment variables first. Then open separate terminals for the services.

Product Service:

~~~bash
cd product_service
npm ci
npm start
~~~

Cart Service:

~~~bash
cd cart_service
npm ci
npm start
~~~

For local development, set PRODUCT_SERVICE_URL to http://localhost:3001 in the Cart Service environment.

API Gateway:

~~~bash
cd apiGateway
npm ci
npm start
~~~

Configure the gateway with:

~~~env
PRODUCT_SERVICE_URL=http://localhost:3001
CART_SERVICE_URL=http://localhost:3002
~~~

### 3. Start the frontend

~~~bash
cd frontend/my-react-app
npm ci
npm run dev
~~~

Open the local URL printed by Vite, usually http://localhost:5173.

## Docker

Each application component has its own Dockerfile. Build images from the matching directory so that the Dockerfile and its build context are correct.

~~~bash
# API Gateway
docker build -t voltmart-api-gateway ./apiGateway

# Cart Service
docker build -t voltmart-cart-service ./cart_service

# Product Service
docker build -t voltmart-product-service ./product_service

# Frontend
docker build -t voltmart-frontend ./frontend/my-react-app
~~~

The frontend Dockerfile uses a multi-stage build: Node.js builds the static frontend assets, and an unprivileged Nginx image serves the production build. Backend service images use Node.js 22 slim base images.

When running the containers, configure the required environment variables and network connectivity between the gateway, backend services, and MongoDB.

## Kubernetes and OpenShift

The k8s directory contains YAML manifests for the API Gateway, Cart Service, Product Service, and frontend. These describe the application workloads and the networking resources used by the project.

Before applying the manifests to a cluster:

1. Confirm the target namespace/project.
2. Ensure the referenced container images exist in the configured registry.
3. Create the required MongoDB credentials Secret.
4. Confirm MongoDB is available and reachable by the Cart Service.
5. Review image references, environment variables, service names, and namespace values.
6. Apply the manifests using the appropriate Kubernetes or OpenShift workflow.

Some manifests use OpenShift Route resources. Standard Kubernetes clusters require an equivalent Ingress or another supported exposure mechanism. The repository's k8s directory does not currently contain a MongoDB deployment manifest; MongoDB must be provisioned separately.

## AWS EC2 deployment

VoltMart has been deployed to an AWS EC2 environment. The project includes working build-and-deploy pipeline automation, taking changes through the container build and deployment process.

The deployment work demonstrates:

- Hosting a containerised application on an EC2-based environment.
- Building application/container artifacts through automation.
- Publishing and using container images.
- Deploying application updates through the configured pipeline.
- Connecting the application components using service configuration and environment variables.

AWS resources can incur charges while running. Stop or remove resources that are no longer needed and check associated storage, networking, and public IPv4 charges.

## CI/CD pipeline

The repository includes a GitHub Actions workflow at:

~~~text
.github/workflows/cart-service-ci.yml
~~~

The workflow is focused on the Cart Service. It runs the automated tests and, for pushes to the main branch, builds and publishes the Cart Service image to Quay.io. It then runs the Python image-update script and commits a changed Kubernetes manifest.

The workflow currently defines these main stages:

1. Check out the repository.
2. Set up Node.js 22.
3. Install Cart Service dependencies with npm ci.
4. Run the Cart Service tests.
5. Authenticate to Quay.io on pushes to main.
6. Build and push the Cart Service image using latest and the commit SHA as tags.
7. Run the Python manifest-update script.
8. Commit and push the updated Cart Service manifest when it changes.

~~~mermaid
flowchart TD
    A[Code push to main] --> B[GitHub Actions]
    B --> C[Install dependencies]
    C --> D[Run automated tests]
    D --> E{Tests pass?}
    E -- No --> F[Stop workflow]
    E -- Yes --> G[Build Docker image]
    G --> H[Push image to Quay.io]
    H --> I[Update Kubernetes manifest]
    I --> J[Commit manifest update]
    J --> K[Deployment pipeline / EC2 environment]
~~~

The project has successfully used its configured pipelines to build and deploy VoltMart to AWS EC2. The workflow file above documents the Cart Service CI and image-update portion of the automation; the deployment pipeline/environment completes the deployment process.

The GitHub Actions workflow references these repository secrets:

- APP_ID
- APP_PRIVATE_KEY
- QUAY_USERNAME
- QUAY_PASSWORD

Configure secret values in the repository's Settings → Secrets and variables → Actions. Do not put secret values in workflow files or commit them to Git.

## Testing

The Cart Service uses Jest and Supertest for API tests.

~~~bash
cd cart_service
npm ci
npm test
~~~

The tests cover Cart Service API behaviour, including its health endpoint and cart operations.

## DevOps skills demonstrated

- Microservices architecture and REST API integration.
- Dockerfiles, image builds, and container registries.
- Kubernetes/OpenShift deployment manifests and service discovery.
- AWS EC2 application deployment.
- CI/CD pipeline automation with GitHub Actions.
- Automated API testing with Jest and Supertest.
- Secure application configuration and secrets handling.
- Python scripting to update deployment manifests.
- Nginx-based production serving for a React frontend.

## Potential next improvements

- Extend automated test and build coverage to all services.
- Add automated security and dependency scanning.
- Add centralised logging, metrics, and alerting.
- Add infrastructure-as-code with Terraform.
- Add API documentation and further integration tests.

## Author

**Uma Victor**

GitHub: [@Elvictor21](https://github.com/Elvictor21)

## Repository

[https://github.com/Elvictor21/voltmart-microservices](https://github.com/Elvictor21/voltmart-microservices)
