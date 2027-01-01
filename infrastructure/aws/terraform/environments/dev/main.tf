resource "aws_vpc" "my_vpc" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name        = "voltmart-dev-vpc"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }

}

#configure subnets
resource "aws_subnet" "public_subnet_1" {
  vpc_id                  = aws_vpc.my_vpc.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "us-east-1a"
  map_public_ip_on_launch = false

  tags = {
    Name        = "voltmart-public-subnet-1"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}
resource "aws_subnet" "public_subnet_2" {
  vpc_id                  = aws_vpc.my_vpc.id
  cidr_block              = "10.0.2.0/24"
  availability_zone       = "us-east-1b"
  map_public_ip_on_launch = false

  tags = {
    Name        = "voltmart-public-subnet-2"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }

}

# Internet Gateway
resource "aws_internet_gateway" "my_igw" {
  vpc_id = aws_vpc.my_vpc.id

  tags = {
    Name        = "voltmart-internet-gateway"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

# Public route table
resource "aws_route_table" "public_route_table" {
  vpc_id = aws_vpc.my_vpc.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.my_igw.id
  }

  tags = {
    Name        = "voltmart-public-route-table"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

# associate route table to public subnet 1
resource "aws_route_table_association" "public_subnet_1_association" {
  subnet_id      = aws_subnet.public_subnet_1.id
  route_table_id = aws_route_table.public_route_table.id
}
# associate route table to public subnet 2

resource "aws_route_table_association" "public_subnet_2_association" {
  subnet_id      = aws_subnet.public_subnet_2.id
  route_table_id = aws_route_table.public_route_table.id
}

# create private subnet 1
resource "aws_subnet" "private_subnet_1" {
  vpc_id                  = aws_vpc.my_vpc.id
  cidr_block              = "10.0.11.0/24"
  availability_zone       = "us-east-1a"
  map_public_ip_on_launch = false

  tags = {
    Name        = "voltmart-private-subnet-1"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

# create private subnet 2
resource "aws_subnet" "private_subnet_2" {
  vpc_id                  = aws_vpc.my_vpc.id
  cidr_block              = "10.0.12.0/24"
  availability_zone       = "us-east-1b"
  map_public_ip_on_launch = false

  tags = {
    Name        = "voltmart-private-subnet-2"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}


# Private route table
resource "aws_route_table" "private_route_table" {
  vpc_id = aws_vpc.my_vpc.id

  route {
    cidr_block     = "0.0.0.0/0"
    nat_gateway_id = aws_nat_gateway.voltmart_nat_gateway.id
  }

  tags = {
    Name        = "voltmart-private-route-table"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}
# private_subnet_1 association
resource "aws_route_table_association" "private_subnet_1_association" {
  subnet_id      = aws_subnet.private_subnet_1.id
  route_table_id = aws_route_table.private_route_table.id
}
# private_subnet_1 association
resource "aws_route_table_association" "private_subnet_2_association" {
  subnet_id      = aws_subnet.private_subnet_2.id
  route_table_id = aws_route_table.private_route_table.id
}

# create Elastic ip

resource "aws_eip" "nat_eip" {
  domain = "vpc"

  tags = {
    Name        = "voltmart-nat-eip"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

# create NAT gateway
resource "aws_nat_gateway" "voltmart_nat_gateway" {
  allocation_id = aws_eip.nat_eip.id
  subnet_id     = aws_subnet.public_subnet_1.id
  depends_on = [
    aws_route_table_association.public_subnet_1_association
  ]
  tags = {
    Name        = "voltmart-nat-gateway"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }

}

# create security group for Apllication load balancer
resource "aws_security_group" "my_alb_sg" {
  name        = "voltmart-alb-sg"
  description = "Security group for VoltMart ALB"
  vpc_id      = aws_vpc.my_vpc.id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    description = "Allow public traffic of the Application Load Balancer"
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
    description = "Allow all outbound traffic from the Application Load Balancer"
  }

  tags = {
    Name        = "voltmart-alb-sg"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

#create aws security group for frontend
resource "aws_security_group" "frontend_sg" {
  name        = "voltmart-frontend-sg"
  description = "Security group for VoltMart frontend"
  vpc_id      = aws_vpc.my_vpc.id

  # Add ingress rule here
  ingress {
    from_port       = 8080
    to_port         = 8080
    protocol        = "tcp"
    security_groups = [aws_security_group.my_alb_sg.id]
    description     = "Allow traffic from the Application Load Balancer to the frontend "
  }

  # Add egress rule here
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
    description = "Allow outbound traffic to Application load balancer"
  }

  tags = {
    Name        = "voltmart-frontend-sg"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}


# create security group for api-gateway

resource "aws_security_group" "api_gateway_sg" {
  name        = "voltmart-api-gateway-sg"
  description = "Security group for VoltMart api-gateway"
  vpc_id      = aws_vpc.my_vpc.id

  # Add ingress rule here
  ingress {
    from_port       = 3000
    to_port         = 3000
    protocol        = "tcp"
    security_groups = [aws_security_group.my_alb_sg.id]
    description     = "inbound traffic to the api-gateway"
  }

  # Add egress rule here
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
    description = "allow outbound traffic from api-gateway"
  }

  tags = {
    Name        = "voltmart-api-gateway-sg"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

# create aws security group or cart-service
resource "aws_security_group" "cart_service_sg" {
  name        = "voltmart-cart-service-sg"
  description = "Security group for VoltMart cart-service"
  vpc_id      = aws_vpc.my_vpc.id

  # Add ingress rule here
  ingress {
    from_port       = 3002
    to_port         = 3002
    protocol        = "tcp"
    security_groups = [aws_security_group.api_gateway_sg.id]
    description     = "allow inbound traffic to cart-service"
  }

  # Add egress rule here
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
    description = "allow out bound traffic out of cart-sevice"
  }

  tags = {
    Name        = "voltmart-cart-service-sg"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}
# Product Service security group
resource "aws_security_group" "product_service_sg" {
  name        = "voltmart-product-service-sg"
  description = "Security group for VoltMart product-service"
  vpc_id      = aws_vpc.my_vpc.id

  ingress {
    from_port       = 3001
    to_port         = 3001
    protocol        = "tcp"
    security_groups = [aws_security_group.api_gateway_sg.id]
    description     = "inbound traffic to the product-service"
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
    description = "allow outbound traffic out of product-service"
  }

  tags = {
    Name        = "voltmart-product-service-sg"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}


# calling the iam modules
module "iam" {
  source = "../../modules/iam"

  cart_mongodb_secret_arn = aws_secretsmanager_secret.cart_mongodb_uri.arn
}
# calling the ecr modules
module "ecr" {
  source = "../../modules/ecr"
}


# calling ecs modules

# calling ecs modules
module "ecs" {
  source = "../../modules/ecs"

  # IAM
  execution_role_arn = module.iam.ecs_task_execution_role_arn

  # ECR repositories
  frontend_repository_url        = module.ecr.frontend_repository_url
  api_gateway_repository_url     = module.ecr.api_gateway_repository_url
  cart_service_repository_url    = module.ecr.cart_service_repository_url
  product_service_repository_url = module.ecr.product_service_repository_url

  # Private subnets
  private_subnet_ids = [
    aws_subnet.private_subnet_1.id,
    aws_subnet.private_subnet_2.id
  ]

  # Security groups
  frontend_sg_id        = aws_security_group.frontend_sg.id
  api_gateway_sg_id     = aws_security_group.api_gateway_sg.id
  cart_service_sg_id    = aws_security_group.cart_service_sg.id
  product_service_sg_id = aws_security_group.product_service_sg.id

  # Public subnets for ALB
  public_subnet_ids = [
    aws_subnet.public_subnet_1.id,
    aws_subnet.public_subnet_2.id
  ]

  # ALB security group
  alb_sg_id = aws_security_group.my_alb_sg.id

  # VPC ID
  vpc_id = aws_vpc.my_vpc.id

  # Cart MongoDB ARN
  cart_mongodb_secret_arn = aws_secretsmanager_secret.cart_mongodb_uri.arn

  # Image tag
  image_tag = var.image_tag

  # Control ECS service deployment
  deploy_services = var.deploy_services
}

