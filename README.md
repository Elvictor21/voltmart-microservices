# VoltMart – Microservices E-Commerce Platform

**A containerised e-commerce application demonstrating microservices architecture, cloud infrastructure, Infrastructure as Code, container orchestration, DevSecOps and automated CI/CD.**

[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?logo=github)](https://github.com/Elvictor21/voltmart-microservices)
[![Docker](https://img.shields.io/badge/Container-Docker-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![AWS](https://img.shields.io/badge/Cloud-AWS-FF9900?logo=amazonaws&logoColor=white)](https://aws.amazon.com/)
[![Terraform](https://img.shields.io/badge/IaC-Terraform-844FBA?logo=terraform&logoColor=white)](https://www.terraform.io/)
[![Jenkins](https://img.shields.io/badge/CI%2FCD-Jenkins-D24939?logo=jenkins&logoColor=white)](https://www.jenkins.io/)

![VoltMart Microservices Architecture](./voltmart-microservices.png)

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Application Features](#2-application-features)
3. [Application Architecture](#3-application-architecture)
4. [Technology Stack](#4-technology-stack)
5. [Microservices](#5-microservices)
6. [Repository Structure](#6-repository-structure)
7. [Local Development](#7-local-development)
8. [Docker and Containerisation](#8-docker-and-containerisation)
9. [Kubernetes and OpenShift](#9-kubernetes-and-openshift)
10. [AWS Cloud Architecture](#10-aws-cloud-architecture)
11. [Terraform Infrastructure as Code](#11-terraform-infrastructure-as-code)
12. [Jenkins CI/CD Pipeline](#12-jenkins-cicd-pipeline)
13. [DevSecOps and Security Integration](#13-devsecops-and-security-integration)
14. [Testing](#14-testing)
15. [Deployment Configuration](#15-deployment-configuration)
16. [Engineering Practices](#16-engineering-practices)
17. [Future Improvements](#17-future-improvements)
18. [Author](#18-author)

---

## 1. Project Overview

VoltMart is a containerised e-commerce application developed using a microservices architecture.

The application separates its major responsibilities into independently developed, built and deployable services. This separation makes it easier to maintain individual components, scale services independently and automate their delivery.

The application consists of:

- A React-based customer-facing frontend.
- An Express.js API Gateway.
- An independent Product Service.
- An independent Cart Service.
- MongoDB for persistent shopping-cart data.

Beyond application development, VoltMart demonstrates practical DevOps engineering through Docker containerisation, Kubernetes/OpenShift orchestration, AWS cloud infrastructure, Terraform automation, Jenkins CI/CD and DevSecOps security integration.

The project incorporates multiple deployment and delivery workflows, including AWS EC2, OpenShift and an AWS ECS Fargate infrastructure architecture.

**Repository:** https://github.com/Elvictor21/voltmart-microservices

## 2. Application Features

VoltMart provides the foundation of an e-commerce shopping experience.

| Feature | Description |
|---|---|
| Product catalogue | Displays available products and product information. |
| Product service | Provides product data through backend API endpoints. |
| API Gateway | Provides a central entry point for frontend API requests. |
| Shopping cart | Supports retrieving and modifying customer shopping carts. |
| Product validation | Cart Service communicates with Product Service to validate product information. |
| Persistent storage | MongoDB stores shopping-cart data. |
| Frontend interface | React-based customer-facing application. |

The services communicate through HTTP APIs rather than sharing application responsibilities inside a single backend process.

## 3. Application Architecture

### Application request flow

The frontend communicates with the API Gateway, which forwards requests to the appropriate backend service.

```mermaid
flowchart TD
    Customer[Customer / Browser]

    Customer --> Frontend[React Frontend]
    Frontend --> Gateway[API Gateway]

    Gateway --> Product[Product Service]
    Gateway --> Cart[Cart Service]

    Cart --> Product
    Cart --> MongoDB[(MongoDB)]

    style Frontend fill:#2563eb,color:#fff
    style Gateway fill:#7c3aed,color:#fff
    style Product fill:#0891b2,color:#fff
    style Cart fill:#0891b2,color:#fff
    style MongoDB fill:#15803d,color:#fff
```

### Service communication

| Component | Port | Responsibility |
|---|---:|---|
| Frontend | 8080 | Customer-facing web interface |
| API Gateway | 3000 | Routes incoming API requests |
| Product Service | 3001 | Product catalogue |
| Cart Service | 3002 | Shopping-cart operations |
| MongoDB | 27017 | Persistent cart storage |

The API Gateway uses environment variables to locate backend services:

```env
PRODUCT_SERVICE_URL=http://product-service:3001
CART_SERVICE_URL=http://cart-service:3002
```

The actual service addresses depend on the deployment environment. Local development uses localhost, while Kubernetes and AWS deployments use their respective service discovery mechanisms.

## 4. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Axios, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Containerisation | Docker |
| Web server | Nginx |
| Orchestration | Kubernetes, Red Hat OpenShift |
| Cloud | Amazon Web Services |
| Infrastructure as Code | Terraform |
| CI/CD | Jenkins, GitHub Actions, Tekton |
| Container registry | Amazon ECR, Quay.io |
| Secret scanning | Gitleaks |
| Infrastructure security | Checkov |
| Container security | Trivy |
| Testing | Jest, Supertest |
| Scripting | Python |
| Operating environment | Linux, Ubuntu |

## 5. Microservices

### 5.1 Frontend

**Technology:** React and Vite.

The frontend provides the customer-facing shopping interface and communicates with backend services through the API Gateway.

The production frontend is packaged using a multi-stage Docker build:

1. Node.js builds the React application.
2. Nginx serves the generated static assets.

The API base URL is configurable through:

```env
VITE_API_URL=http://localhost:3000/api
```

Because Vite embeds environment variables during the build, changes to this value require rebuilding the frontend image.

### 5.2 API Gateway

**Technology:** Node.js and Express.js.

The API Gateway provides a central entry point for frontend requests and forwards requests to the appropriate backend service.

Configuration:

```env
PORT=3000
PRODUCT_SERVICE_URL=http://localhost:3001
CART_SERVICE_URL=http://localhost:3002
```

In cloud deployments, the service URLs are changed to the corresponding internal service discovery addresses.

### 5.3 Product Service

**Technology:** Node.js and Express.js.

The Product Service manages product catalogue information and provides product data to the frontend through the API Gateway.

- Default port: 3001.
- Maintains product information in its product data module.
- Exposes product information through API endpoints.
- Communicates with the Cart Service when product validation is required.

### 5.4 Cart Service

**Technology:** Node.js, Express.js and MongoDB.

The Cart Service handles shopping-cart operations and persistent cart data.

- Default port: 3002.
- Uses MongoDB for persistence.
- Communicates with Product Service to validate product information.
- Provides a health-check endpoint at `/health`.
- Supports retrieving and modifying customer carts.

The Cart Service requires its MongoDB connection configuration and Product Service URL.

For cloud deployments, sensitive database configuration is injected through managed secrets rather than committed to source code.

## 6. Repository Structure

The repository is organised around independently deployable application services and infrastructure automation.

```text
voltmart-microservices/
│
├── Jenkinsfile
├── README.md
├── voltmart-microservices.png
│
├── apiGateway/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── cart_service/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   ├── model/
│   └── tests/
│       └── server.test.js
│
├── product_service/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   ├── package-lock.json
│   ├── products.js
│   └── server.js
│
├── frontend/
│   └── my-react-app/
│       ├── Dockerfile
│       ├── .dockerignore
│       ├── nginx.conf
│       ├── package.json
│       ├── package-lock.json
│       └── src/
│
├── infrastructure/
│   └── aws/
│       └── terraform/
│           ├── environments/
│           │   └── dev/
│           │       ├── main.tf
│           │       ├── providers.tf
│           │       ├── variable.tf
│           │       ├── outputs.tf
│           │       └── secret.tf
│           │
│           └── modules/
│               ├── ecr/
│               ├── ecs/
│               ├── iam/
│               ├── networking/
│               └── security/
│
├── k8s/
│   ├── api-gateway.yaml
│   ├── cart-service.yaml
│   ├── cart-service-test.yaml
│   ├── product-service.yaml
│   └── voltmart-frontend.yaml
│
├── .github/
│   └── workflows/
│       └── cart-service-ci.yml
│
└── script/
    └── update_cart_image.py
```

Each microservice has its own Dockerfile and build context. This allows individual services to be built, scanned and released independently.

## 7. Local Development

### Prerequisites

Install the following:

- Git
- Node.js 22 and npm
- MongoDB
- Docker (optional for local container builds)

### Clone the repository

```bash
git clone https://github.com/Elvictor21/voltmart-microservices.git

cd voltmart-microservices
```

### Start Product Service

```bash
cd product_service

npm ci

npm start
```

### Start Cart Service

Configure its MongoDB connection and Product Service URL, then run:

```bash
cd cart_service

npm ci

npm start
```

For local development, the Product Service URL is:

```env
PRODUCT_SERVICE_URL=http://localhost:3001
```

### Start API Gateway

```bash
cd apiGateway

npm ci

npm start
```

Configure:

```env
PRODUCT_SERVICE_URL=http://localhost:3001
CART_SERVICE_URL=http://localhost:3002
```

### Start Frontend

```bash
cd frontend/my-react-app

npm ci

npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

Ensure MongoDB and all backend services are running before testing the complete shopping workflow.

## 8. Docker and Containerisation

Each service has an independent Dockerfile.

This allows developers and CI/CD systems to build individual service images without requiring Docker Compose.

### Build the images

Run these commands from the repository root:

```bash
# Cart Service
docker build -t cart-service:local ./cart_service

# Product Service
docker build -t product-service:local ./product_service

# API Gateway
docker build -t api-gateway:local ./apiGateway

# Frontend
docker build -t frontend:local ./frontend/my-react-app
```

### Containerisation approach

- Independent image builds for all four application components.
- Separate Docker build contexts.
- `.dockerignore` files to exclude unnecessary build files.
- Node.js 22 slim base images for backend services.
- Multi-stage frontend build using Node.js and Nginx.
- Commit-based image tagging in the Jenkins pipeline.

The pipeline uses a short Git commit SHA as the image tag to make application builds traceable to source-code revisions.

## 9. Kubernetes and OpenShift

VoltMart also uses Kubernetes/OpenShift manifests to describe the deployment of its application components.

The manifests define application workloads and the networking resources required for service communication.

### Main Kubernetes resources

| Resource | Purpose |
|---|---|
| Deployment | Defines the desired state of application Pods. |
| Pod | Runs the application containers. |
| Service | Provides stable internal networking and service discovery. |
| Route | Exposes selected application services through OpenShift. |
| Secret | Stores sensitive application configuration. |
| PersistentVolumeClaim | Requests persistent storage for database data. |

### OpenShift deployment architecture

```mermaid
flowchart TD
    Browser[Customer Browser]

    Browser --> FrontendRoute[Frontend Route]
    Browser --> GatewayRoute[API Gateway Route]

    FrontendRoute --> Frontend[Frontend Service]
    GatewayRoute --> Gateway[API Gateway Service]

    Gateway --> Product[Product Service]
    Gateway --> Cart[Cart Service]

    Cart --> Product
    Cart --> Mongo[(MongoDB)]

    subgraph OpenShift[OpenShift Project]
        Frontend
        Gateway
        Product
        Cart
        Mongo
    end
```

The OpenShift project used for the VoltMart application is:

```text
eltrainvictor-dev
```

The application uses internal service DNS for communication between backend services.

For example:

```text
http://product-service:3001
http://cart-service:3002
```

The Cart Service connects to MongoDB using its internal service address.

### Deployment workflow

The application deployment process includes:

1. Build the application container images.
2. Tag images with their registry paths.
3. Push images to Quay.
4. Configure application Secrets and environment variables.
5. Apply Kubernetes/OpenShift manifests.
6. Verify Deployment rollout status.
7. Test application functionality through the exposed Routes.

The project also incorporates webhook-driven delivery automation with GitHub and Tekton for applying application manifests to OpenShift.

## 10. AWS Cloud Architecture

VoltMart incorporates AWS cloud deployment and infrastructure automation.

The AWS deployment architecture separates public entry points from internal application workloads.

### AWS architecture

```mermaid
flowchart TD
    Internet[Internet Users]

    Internet --> ALB[Public Application Load Balancer]

    ALB --> Frontend[ECS Frontend]
    ALB --> Gateway[ECS API Gateway]

    Gateway --> Product[ECS Product Service]
    Gateway --> Cart[ECS Cart Service]

    Cart --> Mongo[(MongoDB Atlas)]

    subgraph AWS[AWS Cloud]
        subgraph VPC[VoltMart VPC]
            subgraph Public[Public Subnets]
                ALB
                NAT[NAT Gateway]
            end

            subgraph Private[Private Subnets]
                Frontend
                Gateway
                Product
                Cart
            end
        end

        ECR[Amazon ECR]
        Secrets[AWS Secrets Manager]
        Logs[Amazon CloudWatch]
        Discovery[AWS Cloud Map]
    end

    ECR --> Frontend
    ECR --> Gateway
    ECR --> Product
    ECR --> Cart

    Secrets --> Cart
    Discovery -. Service Discovery .-> Gateway
    Discovery -. Service Discovery .-> Cart
    Logs -. Logging .-> Frontend
    Logs -. Logging .-> Gateway
    Logs -. Logging .-> Product
    Logs -. Logging .-> Cart
```

### AWS services

| AWS Service | Responsibility |
|---|---|
| Amazon VPC | Isolated cloud networking. |
| Public and private subnets | Separates internet-facing resources from application workloads. |
| Application Load Balancer | Provides the public application entry point and routes requests. |
| Amazon ECS | Manages container workloads. |
| AWS Fargate | Runs containers without managing EC2 worker instances. |
| Amazon ECR | Stores application container images. |
| AWS IAM | Controls access to AWS resources. |
| AWS Cloud Map | Provides service discovery for microservices. |
| AWS Secrets Manager | Stores sensitive application configuration. |
| Amazon CloudWatch | Collects application and container logs. |
| NAT Gateway | Allows private-subnet workloads to access external services when required. |

### Network architecture

The Terraform environment defines the following VPC structure:

| Network | CIDR |
|---|---|
| VPC | `10.0.0.0/16` |
| Public subnet 1 | `10.0.1.0/24` |
| Public subnet 2 | `10.0.2.0/24` |
| Private subnet 1 | `10.0.11.0/24` |
| Private subnet 2 | `10.0.12.0/24` |

The Application Load Balancer is public-facing, while ECS application tasks are placed in private subnets without public IP addresses.

The load balancer routes:

- General frontend requests to the frontend target group.
- `/api/*` requests to the API Gateway target group.

Backend services communicate using private service discovery through Cloud Map.

### Container configuration

The ECS task definitions use the following baseline configuration:

| Setting | Configuration |
|---|---|
| Launch type | AWS Fargate |
| Task CPU | 256 |
| Task memory | 512 MiB |
| Frontend container port | 8080 |
| API Gateway port | 3000 |
| Product Service port | 3001 |
| Cart Service port | 3002 |
| Service discovery namespace | `voltmart.local` |

The Cart Service receives its MongoDB connection configuration through AWS Secrets Manager.

The project also includes deployment to an AWS EC2 environment, demonstrating containerised application hosting and automated build-and-deploy workflows.

## 11. Terraform Infrastructure as Code

Terraform is used to define and manage the AWS infrastructure configuration.

Instead of manually creating each cloud resource, the infrastructure is represented as reusable Terraform modules.

### Terraform project structure

```text
infrastructure/aws/terraform/
│
├── environments/
│   └── dev/
│       ├── main.tf
│       ├── providers.tf
│       ├── variable.tf
│       ├── outputs.tf
│       └── secret.tf
│
└── modules/
    ├── ecr/
    ├── ecs/
    ├── iam/
    ├── networking/
    └── security/
```

### Module responsibilities

| Module | Responsibility |
|---|---|
| Networking | VPC, public/private subnets, routing and NAT connectivity. |
| Security | Security groups and network access controls. |
| IAM | IAM roles and policies required by ECS workloads. |
| ECR | Container image repositories. |
| ECS | ECS cluster, task definitions, services, load balancing and service discovery integration. |

### Infrastructure configuration

The Terraform configuration includes:

- VPC and subnet configuration.
- Public Application Load Balancer.
- Private ECS Fargate services.
- Security group rules controlling service-to-service traffic.
- ECR repositories with image scanning on push.
- Immutable image tags.
- CloudWatch log groups with retention configuration.
- Cloud Map service discovery.
- Secrets Manager integration for the Cart Service.

The ECS module uses the `deploy_services` variable to control whether ECS service resources are included in a Terraform execution.

The `image_tag` variable allows the pipeline to pass the Git commit SHA into the infrastructure configuration.

### Terraform commands

Run the following commands from:

```bash
cd infrastructure/aws/terraform/environments/dev
```

Format Terraform files:

```bash
terraform fmt -recursive
```

Initialize Terraform:

```bash
terraform init
```

Validate the configuration:

```bash
terraform validate
```

Review proposed infrastructure changes:

```bash
terraform plan
```

Apply an approved infrastructure plan:

```bash
terraform apply
```

Terraform state should be protected and persisted appropriately. For collaborative deployments, use a remote backend with state locking and access controls.

## 12. Jenkins CI/CD Pipeline

The root-level `Jenkinsfile` implements a multi-service CI/CD pipeline for VoltMart.

The pipeline automates source checkout, security scanning, Terraform checks, application testing, Docker image builds, image verification, vulnerability scanning, image publishing and ECS deployment.

### Pipeline architecture

```mermaid
flowchart TD
    A[Developer Pushes Code] --> B[Checkout Source Code]
    B --> C[Validate Deployment Parameters]

    C --> D[Gitleaks Secret Scan]
    D --> E[Checkov Terraform Scan]
    E --> F[Terraform Format Check]
    F --> G[Terraform Init and Validate]

    G --> H{Foundation Apply Enabled?}

    H -- Yes --> I[Terraform Foundation Plan]
    I --> J[Manual Approval]
    J --> K[Terraform Foundation Apply]

    H -- No --> L[Cart Service Tests]
    K --> L

    L --> M[Build Four Docker Images]
    M --> N[Verify Docker Images]
    N --> O[Trivy Image Scanning]

    O --> P{Publish to ECR Enabled?}

    P -- Yes --> Q[AWS Authentication]
    Q --> R[Tag and Push Images to ECR]

    R --> S{ECS Deployment Enabled?}
    S -- Yes --> T[Terraform ECS Deployment Plan]
    T --> U[Manual Approval]
    U --> V[Terraform ECS Apply]

    S -- No --> W[Pipeline Complete]
    P -- No --> W
```

### Pipeline stages

| Stage | Purpose |
|---|---|
| Checkout source code | Retrieves the repository and identifies the Git commit SHA. |
| Parameters Validation | Checks deployment parameter dependencies. |
| Gitleaks Secret Scan | Detects accidentally committed secrets. |
| Terraform Security Scan | Uses Checkov to inspect Terraform infrastructure configuration. |
| Terraform Formatting Check | Verifies Terraform formatting. |
| Terraform Initialization and Validation | Initializes providers and validates Terraform configuration. |
| Terraform Plan - Foundation | Generates the infrastructure plan for foundation resources. |
| Terraform Apply - Foundation | Applies the approved foundation infrastructure plan. |
| Test Cart Service | Installs dependencies and runs automated Cart Service tests. |
| Build Cart Service | Builds the Cart Service Docker image. |
| Build API Gateway | Builds the API Gateway Docker image. |
| Build Frontend | Builds the frontend Docker image. |
| Build Product Service | Builds the Product Service Docker image. |
| Verify Images | Confirms all four images were created successfully. |
| Trivy Scan Images | Scans the application images for HIGH and CRITICAL vulnerabilities. |
| Publish Images to ECR | Authenticates with AWS, tags images and pushes them to ECR. |
| Terraform Plan - ECS Deployment | Generates the ECS service deployment plan. |
| Terraform Apply - ECS Deployment | Applies the approved ECS deployment plan. |

### Image tagging strategy

The pipeline derives a short Git commit SHA:

```bash
git rev-parse --short=7 HEAD
```

The SHA is used as the Docker image tag.

For example:

```text
cart-service:abc1234
product-service:abc1234
api-gateway:abc1234
frontend:abc1234
```

This provides traceability between source-code revisions and container images.

### Jenkins deployment parameters

The pipeline uses three Boolean parameters.

| Parameter | Default | Purpose |
|---|---|---|
| `APPLY_TERRAFORM` | false | Controls foundation infrastructure provisioning. |
| `PUBLISH_TO_ECR` | false | Controls image publishing to Amazon ECR. |
| `DEPLOY_ECS` | false | Controls ECS service deployment. |

For a first-time deployment, the developer enables all three parameters.

For an application update where the infrastructure already exists, foundation provisioning can remain disabled while ECR publishing and ECS deployment are enabled.

The pipeline also checks that ECS deployment cannot be enabled without ECR publishing.

Manual approval steps are included before the two Terraform apply operations.

### AWS credentials in Jenkins

AWS credentials are not stored in the Jenkinsfile or repository.

The pipeline references a Jenkins credential with the ID:

```text
aws-credentials
```

Configure the credential in:

```text
Jenkins → Manage Jenkins → Credentials
```

The current pipeline expects a Username with password credential:

- Username: AWS Access Key ID.
- Password: AWS Secret Access Key.

Jenkins injects the values into the relevant stages as environment variables.

For production environments, an appropriately scoped IAM role with temporary credentials is preferable to long-lived access keys.

A developer cloning the repository must configure their own Jenkins environment, AWS identity, permissions and region.

## 13. DevSecOps and Security Integration

Security checks are incorporated into the delivery workflow rather than being treated as a separate activity.

### Gitleaks

Gitleaks scans Git repository content for accidentally committed secrets.

```bash
gitleaks git . --redact
```

This helps identify exposed credentials and sensitive configuration before delivery continues.

### Checkov

Checkov scans Terraform configuration for infrastructure security and compliance issues.

```bash
checkov \
  --directory infrastructure/aws/terraform/environments/dev \
  --framework terraform
```

It helps identify potentially insecure infrastructure configurations before provisioning.

### Trivy

Trivy scans all four locally built Docker images.

```bash
trivy image --severity HIGH,CRITICAL --exit-code 1 IMAGE
```

The pipeline checks for HIGH and CRITICAL vulnerabilities and fails the scanning stage when the configured scan returns a failure.

### Security principles

- Never commit AWS credentials or database passwords.
- Use Jenkins credentials for pipeline authentication.
- Use AWS IAM with least-privilege permissions.
- Store sensitive application configuration in managed secrets.
- Keep internal services private.
- Use immutable commit-based image tags.
- Scan infrastructure and container images before deployment.

## 14. Testing

The Cart Service includes automated API tests using Jest and Supertest.

Run the tests locally:

```bash
cd cart_service

npm ci

npm test
```

The Jenkins pipeline executes the Cart Service test suite before building the application images.

The project can be extended with additional automated tests for the Product Service, API Gateway and frontend.

## 15. Deployment Configuration

### Required application configuration

| Variable | Used by | Purpose |
|---|---|---|
| `VITE_API_URL` | Frontend | API Gateway base URL embedded during frontend build. |
| `PRODUCT_SERVICE_URL` | API Gateway / Cart Service | Product Service internal URL. |
| `CART_SERVICE_URL` | API Gateway | Cart Service internal URL. |
| `MONGODB_URI` | Cart Service | MongoDB connection string where configured. |
| `PORT` | Backend services | Application listening port. |

Use the environment-specific configuration appropriate to the deployment platform.

### Deployment preparation

Before running the full Jenkins deployment workflow:

1. Configure Jenkins and install the required plugins.
2. Ensure Docker, Terraform, AWS CLI, Gitleaks, Checkov and Trivy are available to the Jenkins agent.
3. Configure AWS credentials securely in Jenkins.
4. Create or verify the required AWS IAM permissions.
5. Confirm the AWS region and account.
6. Configure the Cart Service database secret.
7. Confirm the Terraform environment variables and image tag.
8. Review the deployment parameters before starting the build.
9. Approve infrastructure changes only after reviewing the generated plan.

AWS resources such as NAT Gateways, load balancers, public IPv4 addresses and running compute resources can incur charges. Monitor resource usage and clean up infrastructure when it is no longer required.

## 16. Engineering Practices

VoltMart demonstrates practical engineering and DevOps practices across application development and infrastructure automation.

- **Microservices:** Separates application responsibilities into independent services.
- **Containerisation:** Uses independent Dockerfiles and build contexts.
- **Service discovery:** Uses internal DNS and service networking.
- **Infrastructure as Code:** Defines AWS infrastructure through reusable Terraform modules.
- **CI/CD:** Automates application delivery with Jenkins.
- **DevSecOps:** Integrates secret, infrastructure and container vulnerability scanning.
- **Image traceability:** Uses Git commit SHA tags.
- **Deployment control:** Uses conditional stages and manual infrastructure approvals.
- **Cloud networking:** Separates public entry points from private application workloads.
- **Secrets management:** Keeps credentials outside source control.
- **Testing:** Uses automated API tests as part of the delivery workflow.

## 17. Future Improvements

Potential areas for continued engineering development include:

- Expand automated test coverage across all four services.
- Add integration and end-to-end testing.
- Introduce application monitoring and centralised observability.
- Add automated rollback and deployment health verification.
- Implement remote Terraform state with locking.
- Strengthen IAM authentication using short-lived role credentials.
- Add dependency scanning and software composition analysis.
- Introduce automated performance and load testing.
- Improve application-level health and readiness probes.
- Add deployment notifications and pipeline reporting.

## 18. Author

**Uma Victor life**

GitHub: [@Elvictor21](https://github.com/Elvictor21)

Project repository:

[Elvictor21/voltmart-microservices](https://github.com/Elvictor21/voltmart-microservices)

---

*VoltMart – Building, securing, automating and deploying a containerised microservices application.*