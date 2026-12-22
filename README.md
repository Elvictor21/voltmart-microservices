# VoltMart – Microservices E-Commerce Platform

VoltMart is a containerised e-commerce application built with a microservices architecture. The project separates the frontend, API gateway, product catalogue, and shopping-cart functionality into independently deployable services.
![VoltMart Microservices Architecture](images/voltmart-microservices.png)

The repository demonstrates practical application of software development and DevOps practices, including Docker, Kubernetes/OpenShift manifests, automated testing, and a GitHub Actions CI/CD workflow.

## Project Overview

The application is organised around four main components:

- **Frontend:** React application that provides the shopping interface.
- **API Gateway:** Express service that provides a single API entry point and forwards requests to backend services.
- **Product Service:** Express service that exposes product catalogue endpoints.
- **Cart Service:** Express and MongoDB-backed service for managing shopping carts.

## Architecture

```mermaid
flowchart TD
    User[Customer] --> UI[React Frontend]
    UI --> GW[API Gateway]
    GW --> PS[Product Service]
    GW --> CS[Cart Service]
    CS --> PS
    CS --> DB[(MongoDB)]
```

The frontend communicates with the API Gateway. The gateway routes product and cart requests to their respective services. The Cart Service retrieves product information from the Product Service and persists cart data in MongoDB.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Axios, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Containers | Docker |
| Orchestration | Kubernetes, Red Hat OpenShift |
| CI/CD | GitHub Actions |
| Container registry | Quay.io |
| Testing | Jest, Supertest |
| Automation | Python |

## Repository Structure

```text
voltmart-microservices/
├── .github/
│   └── workflows/
│       └── cart-service-ci.yml
├── apiGateway/
│   ├── Dockerfile
│   └── ...
├── cart_service/
│   ├── model/
│   ├── tests/
│   ├── Dockerfile
│   └── ...
├── frontend/
│   └── my-react-app/
│       ├── Dockerfile
│       └── ...
├── k8s/
│   ├── api-gateway.yaml
│   ├── cart-service.yaml
│   ├── cart-service-test.yaml
│   ├── product-service.yaml
│   └── voltmart-frontend.yaml
├── product_service/
│   ├── Dockerfile
│   └── ...
└── script/
    └── update_cart_image.py
```

## Services

### 1. Frontend

The frontend is a React application built with Vite. It provides the customer-facing interface and communicates with the backend through the API Gateway.

The API base URL can be configured with:

```env
VITE_API_URL=http://localhost:3000/api
```

For local development, the Vite development server normally runs on port `5173`.

### 2. API Gateway

The API Gateway is an Express application that acts as the entry point for frontend API requests.

- Default port: `3000`
- Product Service URL: `PRODUCT_SERVICE_URL`
- Cart Service URL: `CART_SERVICE_URL`

It forwards product requests to the Product Service and cart requests to the Cart Service.

### 3. Product Service

The Product Service is an Express application responsible for exposing the product catalogue.

- Default port: `3001`
- Provides endpoints for listing products, retrieving featured products, and retrieving an individual product.
- The current catalogue is provided by the service's local product data module.

### 4. Cart Service

The Cart Service is an Express application that manages customer cart operations and stores cart data in MongoDB using Mongoose.

- Default port: `3002`
- Validates cart item quantities.
- Retrieves product details from the Product Service before adding an item.
- Exposes a health-check endpoint at `/health`.

The service uses the following configuration values:

| Variable | Purpose |
|---|---|
| `PORT` | Cart Service listening port |
| `MONGO_USERNAME` | MongoDB username |
| `MONGO_PASSWORD` | MongoDB password |
| `MONGO_HOST` | MongoDB hostname |
| `MONGO_PORT` | MongoDB port |
| `MONGO_DATABASE` | MongoDB database name |
| `PRODUCT_SERVICE_URL` | Product Service base URL |

Do not commit real credentials to the repository. Supply them through a local environment file or a Kubernetes/OpenShift Secret.

## Running Locally

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Elvictor21/voltmart-microservices.git
cd voltmart-microservices
```

### 2. Start MongoDB

Make sure MongoDB is running and that you have created or selected the database and credentials required by the Cart Service.

Configure the Cart Service environment variables before starting it.

### 3. Start the Product Service

Open a terminal:

```bash
cd product_service
npm install
npm start
```

### 4. Start the Cart Service

Open another terminal:

```bash
cd cart_service
npm install
npm start
```

Set the MongoDB environment variables and `PRODUCT_SERVICE_URL` for your local environment. For local development, the Product Service URL is typically `http://localhost:3001`.

### 5. Start the API Gateway

Open another terminal:

```bash
cd apiGateway
npm install
npm start
```

For local development, the gateway should be configured to use:

```env
PRODUCT_SERVICE_URL=http://localhost:3001
CART_SERVICE_URL=http://localhost:3002
```

### 6. Start the frontend

Open another terminal:

```bash
cd frontend/my-react-app
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal (normally `http://localhost:5173`).

## Docker

Dockerfiles are included for the API Gateway, Cart Service, Product Service, and frontend. Build each image from its corresponding service directory.

Example:

```bash
# Build the API Gateway image
cd apiGateway
docker build -t voltmart-api-gateway .

# Build the Cart Service image
cd ../cart_service
docker build -t voltmart-cart-service .

# Build the Product Service image
cd ../product_service
docker build -t voltmart-product-service .

# Build the frontend image
cd ../frontend/my-react-app
docker build -t voltmart-frontend .
```

Run the containers with the appropriate environment variables and network configuration. The Cart Service also requires access to MongoDB and the Product Service.

## Kubernetes and OpenShift

The `k8s/` directory contains deployment and service manifests for the frontend, API Gateway, Product Service, and Cart Service. The manifests also include OpenShift Route resources for exposing the frontend and API Gateway.

The application manifests use the project namespace:

```text
eltrainvictor-dev
```

The deployment configuration includes service discovery, container image references, environment configuration, and resource requests and limits. The Cart Service obtains MongoDB credentials from a Kubernetes/OpenShift Secret named `mongodb-credentials`.

Before deploying:

1. Confirm that the target namespace/project exists.
2. Make sure the required container images are available in the configured registry.
3. Create the `mongodb-credentials` Secret with the expected MongoDB credential keys.
4. Confirm MongoDB is deployed and reachable from the Cart Service.
5. Review image tags, service URLs, and namespace values in the manifests.
6. Apply the manifests using the deployment workflow appropriate for your Kubernetes or OpenShift environment.

**Note:** OpenShift Route is an OpenShift-specific resource. A standard Kubernetes cluster needs an equivalent ingress configuration or another supported way to expose the application. The repository's manifests do not include a MongoDB deployment definition; the database must be provided separately.

## CI/CD Pipeline

The repository includes a GitHub Actions workflow:

` .github/workflows/cart-service-ci.yml `

The workflow is focused on the Cart Service and is triggered by relevant changes to the Cart Service directory and workflow file.

The pipeline performs the following steps:

1. Checks out the repository.
2. Sets up Node.js 22.
3. Installs Cart Service dependencies with `npm ci`.
4. Runs the Cart Service automated tests.
5. On pushes to the main branch, generates a GitHub App token.
6. Authenticates to Quay.io.
7. Builds and pushes the Cart Service image using both the `latest` tag and the commit SHA.
8. Runs the image-update script to update the Cart Service Kubernetes manifest.
9. Commits and pushes the manifest change.

### CI/CD flow

```mermaid
flowchart TD
    A[Push to main] --> B[GitHub Actions]
    B --> C[Checkout source]
    C --> D[Set up Node.js 22]
    D --> E[Install dependencies]
    E --> F[Run Jest tests]
    F --> G{Tests pass?}
    G -- No --> H[Stop workflow]
    G -- Yes --> I[Build Cart Service image]
    I --> J[Push image to Quay.io]
    J --> K[Update Kubernetes image tag]
    K --> L[Commit and push manifest]
```

The workflow requires repository secrets for its GitHub App and Quay registry authentication. The names referenced by the workflow are:

- `APP_ID`
- `APP_PRIVATE_KEY`
- `QUAY_USERNAME`
- `QUAY_PASSWORD`

Configure these under the repository's **Settings → Secrets and variables → Actions**. Never place secret values in workflow files or commit them to Git.

The workflow builds and publishes the Cart Service image and updates its deployment manifest. This workflow alone should not be interpreted as proof of a complete automatic rollout to an OpenShift cluster; deployment execution depends on the configured cluster-side process.

## API Endpoints

The following routes are exposed by the services and/or forwarded through the API Gateway.

### Product Service

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/products` | Retrieve products |
| GET | `/products/featured` | Retrieve featured products |
| GET | `/products/:id` | Retrieve a product by ID |

### Cart Service

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/cart/:userId` | Retrieve a user's cart |
| POST | `/cart/:userId/items` | Add an item to a cart |
| PATCH | `/cart/:userId/items/:productId` | Update a cart item's quantity |
| DELETE | `/cart/:userId/items/:productId` | Remove an item |
| DELETE | `/cart/:userId/items` | Clear a cart |

### API Gateway

The frontend uses the gateway's `/api` routes:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | Forward product listing request |
| GET | `/api/products/featured` | Forward featured products request |
| GET | `/api/products/:id` | Forward product lookup |
| GET | `/api/cart/:userId` | Forward cart retrieval |
| POST | `/api/cart/:userId/items` | Forward add-to-cart request |
| PATCH | `/api/cart/:userId/items/:productId` | Forward quantity update |
| DELETE | `/api/cart/:userId/items/:productId` | Forward item removal |
| DELETE | `/api/cart/:userId/items` | Forward clear-cart request |

## Testing

The Cart Service uses Jest and Supertest for automated API tests.

Run the tests:

```bash
cd cart_service
npm install
npm test
```

The test suite covers the health endpoint, cart retrieval, adding an item, invalid quantity handling, and product-not-found handling.

## DevOps Practices Demonstrated

This project provides hands-on experience with:

- Designing and organising a microservices application.
- Building REST APIs with Node.js and Express.
- Containerising services with Docker.
- Managing service-to-service communication.
- Deploying workloads with Kubernetes and OpenShift manifests.
- Exposing applications using OpenShift Routes.
- Managing application configuration and secrets.
- Writing automated API tests.
- Building CI workflows with GitHub Actions.
- Publishing container images to Quay.io.
- Updating deployment manifests as part of a CI/CD workflow.
- Using Python to automate deployment-manifest updates.

## Future Improvements

Potential next steps for the project include:

- Extend automated CI/CD coverage to every service.
- Complete and document automated rollout to OpenShift.
- Add persistent storage for the product catalogue.
- Implement and document customer and order APIs.
- Add authentication and authorisation.
- Add API documentation with OpenAPI/Swagger.
- Introduce application monitoring, centralised logging, and alerting.
- Add container and dependency security scanning.
- Manage cloud infrastructure with Terraform.

These are improvement areas, not claims that the features are already implemented.

## Author

**Uma Victor**

GitHub: [@Elvictor21](https://github.com/Elvictor21)

## Repository

[https://github.com/Elvictor21/voltmart-microservices](https://github.com/Elvictor21/voltmart-microservices)
