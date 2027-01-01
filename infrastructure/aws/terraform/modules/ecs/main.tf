# ecs cluster
resource "aws_ecs_cluster" "voltmart_cluster" {
  name = "voltmart-cluster"

  tags = {
    Name        = "voltmart-cluster"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}
# DNS namespace for service discovery

resource "aws_service_discovery_private_dns_namespace" "voltmart" {
  name        = "voltmart.local"
  description = "Private DNS namespace for VoltMart services"
  vpc         = var.vpc_id
}
# product-service discovery
resource "aws_service_discovery_service" "product_service" {
  name = "product-service"

  dns_config {
    namespace_id = aws_service_discovery_private_dns_namespace.voltmart.id

    dns_records {
      ttl  = 10
      type = "A"
    }

    routing_policy = "MULTIVALUE"
  }

  health_check_custom_config {}
}

#cart-service discovery
resource "aws_service_discovery_service" "cart_service" {
  name = "cart-service"

  dns_config {
    namespace_id = aws_service_discovery_private_dns_namespace.voltmart.id

    dns_records {
      ttl  = 10
      type = "A"
    }

    routing_policy = "MULTIVALUE"
  }

  health_check_custom_config {}
}

#frontend task defination

resource "aws_ecs_task_definition" "frontend" {
  family                   = "voltmart-frontend"
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]

  cpu    = "256"
  memory = "512"

  execution_role_arn = var.execution_role_arn

  container_definitions = jsonencode([
    {
      name      = "frontend"
      image     = "${var.frontend_repository_url}:${var.image_tag}"
      essential = true

      portMappings = [
        {
          containerPort = 8080
          protocol      = "tcp"
        }
      ]

      logConfiguration = {
        logDriver = "awslogs"

        options = {
          "awslogs-group"         = "/ecs/voltmart-frontend"
          "awslogs-region"        = "us-east-1"
          "awslogs-stream-prefix" = "ecs"
        }
      }
    }
  ])
  depends_on = [aws_cloudwatch_log_group.frontend]
}

resource "aws_cloudwatch_log_group" "frontend" {
  name              = "/ecs/voltmart-frontend"
  retention_in_days = 7
}

# api-gateway task defination

resource "aws_ecs_task_definition" "api_gateway" {
  family                   = "voltmart-api-gateway"
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]

  cpu    = "256"
  memory = "512"

  execution_role_arn = var.execution_role_arn

  container_definitions = jsonencode([
    {
      name      = "api-gateway"
      image     = "${var.api_gateway_repository_url}:${var.image_tag}"
      essential = true

      portMappings = [
        {
          containerPort = 3000
          protocol      = "tcp"
        }
      ]
      environment = [
        {
          name  = "PRODUCT_SERVICE_URL"
          value = "http://product-service.voltmart.local:3001"
        },
        {
          name  = "CART_SERVICE_URL"
          value = "http://cart-service.voltmart.local:3002"
        }
      ]

      logConfiguration = {
        logDriver = "awslogs"

        options = {
          "awslogs-group"         = "/ecs/voltmart-api-gateway"
          "awslogs-region"        = "us-east-1"
          "awslogs-stream-prefix" = "ecs"
        }
      }
    }
  ])
  depends_on = [aws_cloudwatch_log_group.api_gateway]

}

resource "aws_cloudwatch_log_group" "api_gateway" {
  name              = "/ecs/voltmart-api-gateway"
  retention_in_days = 7
}

#task defination cart service
resource "aws_ecs_task_definition" "cart_service" {
  family                   = "voltmart-cart-service"
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]

  cpu    = "256"
  memory = "512"

  execution_role_arn = var.execution_role_arn



  container_definitions = jsonencode([
    {
      name      = "cart-service"
      image     = "${var.cart_service_repository_url}:${var.image_tag}"
      essential = true

      secrets = [
        {
          name      = "MONGODB_URI"
          valueFrom = var.cart_mongodb_secret_arn
        }
      ]
      portMappings = [
        {
          containerPort = 3002
          protocol      = "tcp"
        }
      ]

      logConfiguration = {
        logDriver = "awslogs"

        options = {
          "awslogs-group"         = "/ecs/voltmart-cart-service"
          "awslogs-region"        = "us-east-1"
          "awslogs-stream-prefix" = "ecs"
        }
      }
    }
  ])
  depends_on = [aws_cloudwatch_log_group.cart_service]
}
resource "aws_cloudwatch_log_group" "cart_service" {
  name              = "/ecs/voltmart-cart-service"
  retention_in_days = 7
}

# task defination for product-service

resource "aws_ecs_task_definition" "product_service" {
  family                   = "voltmart-product-service"
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]

  cpu    = "256"
  memory = "512"

  execution_role_arn = var.execution_role_arn

  container_definitions = jsonencode([
    {
      name      = "product-service"
      image     = "${var.product_service_repository_url}:${var.image_tag}"
      essential = true

      portMappings = [
        {
          containerPort = 3001
          protocol      = "tcp"
        }
      ]

      logConfiguration = {
        logDriver = "awslogs"

        options = {
          "awslogs-group"         = "/ecs/voltmart-product-service"
          "awslogs-region"        = "us-east-1"
          "awslogs-stream-prefix" = "ecs"
        }
      }
    }

  ])
  depends_on = [aws_cloudwatch_log_group.product_service]
}
resource "aws_cloudwatch_log_group" "product_service" {
  name              = "/ecs/voltmart-product-service"
  retention_in_days = 7
}

# frontend service
resource "aws_ecs_service" "frontend" {
  count            = var.deploy_services ? 1 : 0
  name             = "voltmart-frontend-service"
  cluster          = aws_ecs_cluster.voltmart_cluster.id
  task_definition  = aws_ecs_task_definition.frontend.arn
  desired_count    = 1
  launch_type      = "FARGATE"
  platform_version = "LATEST"
  network_configuration {
    subnets          = var.private_subnet_ids
    security_groups  = [var.frontend_sg_id]
    assign_public_ip = false
  }
  load_balancer {
    target_group_arn = aws_lb_target_group.frontend.arn
    container_name   = "frontend"
    container_port   = 8080
  }

}

# API Gateway service
resource "aws_ecs_service" "api_gateway" {
  count            = var.deploy_services ? 1 : 0
  name             = "voltmart-api-gateway-service"
  cluster          = aws_ecs_cluster.voltmart_cluster.id
  task_definition  = aws_ecs_task_definition.api_gateway.arn
  desired_count    = 1
  launch_type      = "FARGATE"
  platform_version = "LATEST"

  network_configuration {
    subnets          = var.private_subnet_ids
    security_groups  = [var.api_gateway_sg_id]
    assign_public_ip = false
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.api_gateway.arn
    container_name   = "api-gateway"
    container_port   = 3000
  }

}

# Cart Service
resource "aws_ecs_service" "cart_service" {
  count            = var.deploy_services ? 1 : 0
  name             = "voltmart-cart-service"
  cluster          = aws_ecs_cluster.voltmart_cluster.id
  task_definition  = aws_ecs_task_definition.cart_service.arn
  desired_count    = 1
  launch_type      = "FARGATE"
  platform_version = "LATEST"

  network_configuration {
    subnets          = var.private_subnet_ids
    security_groups  = [var.cart_service_sg_id]
    assign_public_ip = false
  }
  service_registries {
    registry_arn = aws_service_discovery_service.cart_service.arn
  }
}

# Product Service
resource "aws_ecs_service" "product_service" {
  count            = var.deploy_services ? 1 : 0
  name             = "voltmart-product-service"
  cluster          = aws_ecs_cluster.voltmart_cluster.id
  task_definition  = aws_ecs_task_definition.product_service.arn
  desired_count    = 1
  launch_type      = "FARGATE"
  platform_version = "LATEST"

  network_configuration {
    subnets          = var.private_subnet_ids
    security_groups  = [var.product_service_sg_id]
    assign_public_ip = false
  }
  service_registries {
    registry_arn = aws_service_discovery_service.product_service.arn
  }
}

# Application Load Balancer
resource "aws_lb" "voltmart_alb" {
  name               = "voltmart-alb"
  internal           = false
  load_balancer_type = "application"

  security_groups            = [var.alb_sg_id]
  subnets                    = var.public_subnet_ids
  drop_invalid_header_fields = true
  enable_deletion_protection = false

  tags = {
    Name        = "voltmart-alb"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

# Frontend target group
resource "aws_lb_target_group" "frontend" {
  name        = "voltmart-frontend-tg"
  port        = 8080
  protocol    = "HTTP"
  target_type = "ip"
  vpc_id      = var.vpc_id

  health_check {
    enabled             = true
    path                = "/"
    protocol            = "HTTP"
    matcher             = "200"
    interval            = 30
    timeout             = 5
    healthy_threshold   = 2
    unhealthy_threshold = 3
  }

  tags = {
    Name        = "voltmart-frontend-tg"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

# api-gateway target group
resource "aws_lb_target_group" "api_gateway" {
  name        = "voltmart-api-gateway-tg"
  port        = 3000
  protocol    = "HTTP"
  target_type = "ip"
  vpc_id      = var.vpc_id

  health_check {
    enabled             = true
    path                = "/"
    protocol            = "HTTP"
    matcher             = "200"
    interval            = 30
    timeout             = 5
    healthy_threshold   = 2
    unhealthy_threshold = 3
  }

  tags = {
    Name        = "voltmart-api-gateway-tg"
    Project     = "VoltMart"
    Environment = "dev"
    ManagedBy   = "Terraform"
  }
}

#Apllication load balacer listener
resource "aws_lb_listener" "voltmart_listener" {
  load_balancer_arn = aws_lb.voltmart_alb.arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.frontend.arn
  }
}

# ALB listener rule for /api/*
resource "aws_lb_listener_rule" "api_gateway_rule" {
  listener_arn = aws_lb_listener.voltmart_listener.arn
  priority     = 100

  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.api_gateway.arn
  }

  condition {
    path_pattern {
      values = ["/api/*"]
    }
  }
}
