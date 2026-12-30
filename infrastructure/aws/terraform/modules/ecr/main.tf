# frontend repository

resource "aws_ecr_repository" "frontend" {
  name                 = "voltmart-frontend"
  image_tag_mutability = "IMMUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Name        = "voltmart-frontend"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}
#  api-gateway repository

resource "aws_ecr_repository" "api_gateway" {
  name                 = "voltmart-api-gateway"
  image_tag_mutability = "IMMUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Name        = "voltmart-api-gateway"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

#cart-sevice repository
resource "aws_ecr_repository" "cart_service" {
  name                 = "voltmart-cart-service"
  image_tag_mutability = "IMMUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }
  tags = {
    Name        = "voltmart-cart-service"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}
#product-service repository
resource "aws_ecr_repository" "product_service" {
  name                 = "voltmart-product-service"
  image_tag_mutability = "IMMUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }
  tags = {
    Name        = "voltmart-product-service"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}
