
pipeline {
    agent any

    stages {
        stage('Checkout source code') {
            steps {
                checkout scm
            }
        }

        stage('Gitleaks secret scan') {
            steps {
                sh "gitleaks git . --redact"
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
                    sh 'docker build -t cart-service .'
                }
            }
        }

        stage('Build api-gateway') {
            steps {
                dir('apiGateway/') {
                    sh 'docker build -t api-gateway .'
                }
            }
        }

        stage('Build frontend') {
            steps {
                dir('frontend/my-react-app') {
                    sh 'docker build -t frontend .'
                }
            }
        }

        stage('Build product-service') {
            steps {
                dir('product_service/') {
                    sh 'docker build -t product-service .'
                }
            }
        }

        stage('Verify images are built') {
            steps {
                sh """
                    docker image inspect --format='{{.Id}}' cart-service &&
                    docker image inspect --format='{{.Id}}' api-gateway &&
                    docker image inspect --format='{{.Id}}' frontend &&
                    docker image inspect --format='{{.Id}}' product-service
                """
            }
        }

        stage('Trivy scan images') {
            steps {
                sh '''
                    images="cart-service api-gateway frontend product-service"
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
    }
}
