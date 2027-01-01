variable "execution_role_arn" {
  description = "IAM execution role ARN for VoltMart ECS tasks"
  type        = string
}

variable "frontend_repository_url" {
  description = "ECR repository URL for VoltMart frontend"
  type        = string
}

variable "api_gateway_repository_url" {
  description = "ECR repository URL for VoltMart api-gateway"
  type        = string
}
variable "cart_service_repository_url" {
  description = "ECR repository URL for VoltMart cart-service"
  type        = string
}

variable "product_service_repository_url" {
  description = "ECR repository URL for VoltMart product-service"
  type        = string
}
variable "private_subnet_ids" {
  description = "Private subnet IDs for VoltMart ECS services"
  type        = list(string)
}

variable "frontend_sg_id" {
  description = "Security group ID for VoltMart frontend"
  type        = string
}

variable "api_gateway_sg_id" {
  description = "Security group ID for VoltMart API Gateway"
  type        = string
}

variable "cart_service_sg_id" {
  description = "Security group ID for VoltMart Cart Service"
  type        = string
}

variable "product_service_sg_id" {
  description = "Security group ID for VoltMart Product Service"
  type        = string
}

variable "public_subnet_ids" {
  description = "Public subnet IDs for VoltMart Application Load Balancer"
  type        = list(string)
}
variable "alb_sg_id" {
  description = "Security group ID for VoltMart Application Load Balancer"
  type        = string
}
variable "vpc_id" {
  description = "VPC ID for VoltMart load balancer target groups"
  type        = string
}

variable "cart_mongodb_secret_arn" {
  description = "ARN of the Cart Service MongoDB secret"
  type        = string
}

variable "image_tag" {
  description = "Immutable Docker image tag, normally the Git commit SHA"
  type        = string
}
variable "deploy_services" {
  description = "Controls whether VoltMart ECS services are deployed"
  type        = bool
  default     = false
}
