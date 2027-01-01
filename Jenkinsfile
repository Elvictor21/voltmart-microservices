```groovy
pipeline {
    agent any

    environment {
        AWS_REGION = 'us-east-1'
    }

parameters {
    booleanParam(
        name: 'PUBLISH_TO_ECR',
        defaultValue: false,
        description: 'Enable only when AWS infrastructure and credentials are ready'
    )

    booleanParam(
        name: 'APPLY_TERRAFORM',
        defaultValue: false,
        description: 'Enable only when Terraform foundation infrastructure provisioning is explicitly approved'
    )

    booleanParam(
        name: 'DEPLOY_ECS',
        defaultValue: false,
        description: 'Enable only when deploying ECS services is explicitly approved'
    )
}

    stages {

        stage('Checkout source code') {
            steps {
                checkout scm

                script {
                    env.GIT_SHORT_SHA = sh(
                        returnStdout: true,
                        script: 'git rev-parse --short=7 HEAD'
                    ).trim()

                    echo "Building from Git commit: ${env.GIT_SHORT_SHA}"
                }
            }
        }
        stage('Parameters Validation') {
           steps {
            script {
               if (params.DEPLOY_ECS == true && params.PUBLISH_TO_ECR == false) {
                error('Please enable PUBLISH_TO_ECR before deploying to ECS.')
            }

            echo 'Deployment parameters validated successfully.'
        }
    }
}

        stage('Gitleaks secret scan') {
            steps {
                sh 'gitleaks git . --redact'
            }
        }

        stage('Terraform Security Scan - Checkov') {
            steps {
                sh '''
                    checkov --directory infrastructure/aws/terraform/environments/dev --framework terraform
                '''
            }
        }

        stage('Terraform Formatting Check') {
            steps {
                dir('infrastructure/aws/terraform/environments/dev') {
                    sh 'terraform fmt -check --recursive'
                }
            }
        }

        stage('Terraform Initialization and Validation') {
            steps {
                dir('infrastructure/aws/terraform/environments/dev') {
                    sh 'terraform init && terraform validate'
                }
            }
        }

        stage('Terraform Plan - Foundation') {
            steps {
                dir('infrastructure/aws/terraform/environments/dev') {
                    sh '''
                        terraform plan \
                            -var="image_tag=$GIT_SHORT_SHA" \
                            -var="deploy_services=false" \
                            -out=tfplan
                    '''
                }
            }
        }

        stage('Terraform Apply - Foundation') {
            when {
                expression {
                    params.APPLY_TERRAFORM == true
                }
            }

            steps {
                input message: 'Do you approve applying the Terraform foundation infrastructure plan?',
                      ok: 'Approve Foundation Apply'

                dir('infrastructure/aws/terraform/environments/dev') {
                    sh 'terraform apply -auto-approve tfplan'
                }
            }
        }

        stage('Test Cart Service') {
            steps {
                dir('cart_service/') {
                    sh 'npm ci && npm test'
                }
            }
        }

        stage('Build Cart Service') {
            steps {
                dir('cart_service/') {
                    sh 'docker build -t cart-service:$GIT_SHORT_SHA .'
                }
            }
        }

        stage('Build API Gateway') {
            steps {
                dir('apiGateway/') {
                    sh 'docker build -t api-gateway:$GIT_SHORT_SHA .'
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('frontend/my-react-app') {
                    sh 'docker build -t frontend:$GIT_SHORT_SHA .'
                }
            }
        }

        stage('Build Product Service') {
            steps {
                dir('product_service/') {
                    sh 'docker build -t product-service:$GIT_SHORT_SHA .'
                }
            }
        }

        stage('Verify images are built') {
            steps {
                sh """
                    docker image inspect --format='{{.Id}}' cart-service:$GIT_SHORT_SHA &&
                    docker image inspect --format='{{.Id}}' api-gateway:$GIT_SHORT_SHA &&
                    docker image inspect --format='{{.Id}}' frontend:$GIT_SHORT_SHA &&
                    docker image inspect --format='{{.Id}}' product-service:$GIT_SHORT_SHA
                """
            }
        }

        stage('Trivy scan images') {
            steps {
                sh '''
                    images="cart-service:$GIT_SHORT_SHA api-gateway:$GIT_SHORT_SHA frontend:$GIT_SHORT_SHA product-service:$GIT_SHORT_SHA"
                    scan_failed=0

                    for image in $images
                    do
                        echo "Scanning $image..."

                        if ! trivy image --severity HIGH,CRITICAL --exit-code 1 "$image"; then
                            echo "Security issues detected in $image"
                            scan_failed=1
                        fi
                    done

                    exit "$scan_failed"
                '''
            }
        }

        stage('Publish images to Amazon ECR') {
            when {
                expression {
                    params.PUBLISH_TO_ECR == true
                }
            }

            steps {
                echo 'ECR publishing has been enabled.'

                script {
                    // Retrieve AWS account ID
                    env.AWS_ACCOUNT_ID = sh(
                        returnStdout: true,
                        script: 'aws sts get-caller-identity --query Account --output text'
                    ).trim()

                    // Construct ECR registry URL
                    env.ECR_REGISTRY = "${env.AWS_ACCOUNT_ID}.dkr.ecr.${env.AWS_REGION}.amazonaws.com"

                    // Authenticate Docker with ECR
                    sh '''
                        aws ecr get-login-password --region "$AWS_REGION" |
                        docker login --username AWS --password-stdin "$ECR_REGISTRY"
                    '''

                    // Define ECR repositories
                    env.ECR_CART_REPO = "${env.ECR_REGISTRY}/voltmart-cart-service"
                    env.ECR_API_REPO = "${env.ECR_REGISTRY}/voltmart-api-gateway"
                    env.ECR_PRODUCT_REPO = "${env.ECR_REGISTRY}/voltmart-product-service"
                    env.ECR_FRONTEND_REPO = "${env.ECR_REGISTRY}/voltmart-frontend"

                    // Tag images
                    sh '''
                        docker tag cart-service:$GIT_SHORT_SHA "$ECR_CART_REPO:$GIT_SHORT_SHA"
                        docker tag product-service:$GIT_SHORT_SHA "$ECR_PRODUCT_REPO:$GIT_SHORT_SHA"
                        docker tag api-gateway:$GIT_SHORT_SHA "$ECR_API_REPO:$GIT_SHORT_SHA"
                        docker tag frontend:$GIT_SHORT_SHA "$ECR_FRONTEND_REPO:$GIT_SHORT_SHA"
                    '''

                    // Push images
                    sh '''
                        docker push "$ECR_CART_REPO:$GIT_SHORT_SHA"
                        docker push "$ECR_PRODUCT_REPO:$GIT_SHORT_SHA"
                        docker push "$ECR_API_REPO:$GIT_SHORT_SHA"
                        docker push "$ECR_FRONTEND_REPO:$GIT_SHORT_SHA"
                    '''
                }
            }
        }

        stage('Terraform Plan - ECS Deployment') {
           when {
             expression {
               params.DEPLOY_ECS == true && params.PUBLISH_TO_ECR == true
            }
         }

            steps {
            dir('infrastructure/aws/terraform/environments/dev') {
            sh '''
                terraform plan \
                    -var="image_tag=$GIT_SHORT_SHA" \
                    -var="deploy_services=true" \
                    -out=deployment.tfplan
            '''
        }
    }
        }
        stage("Terraform Apply - ECS Deployment"){
            when{
                expression{
                       params.DEPLOY_ECS == true && params.PUBLISH_TO_ECR == true 
                }
            }
            steps {
                input message: 'Do you approve deploying the VoltMart ECS services?',
                ok: 'Approve ECS Deployment'
            dir('infrastructure/aws/terraform/environments/dev') {
            sh '''
             terraform apply -auto-approve deployment.tfplan
            '''
        }
    }
        }
    }
}
```