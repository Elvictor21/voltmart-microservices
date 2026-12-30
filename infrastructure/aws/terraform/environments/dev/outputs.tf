output "ecs_task_execution_role_arn" {
  description = "ARN of the VoltMart ECS task execution role"
  value       = module.iam.ecs_task_execution_role_arn
}
#Outputs for the four ECR repositories

output "frontend_repository_url" {
  description = "Frontend ECR repository URL"
  value       = module.ecr.frontend_repository_url
}

output "api_gateway_repository_url" {
  description = "API Gateway ECR repository URL"
  value       = module.ecr.api_gateway_repository_url
}

output "cart_service_repository_url" {
  description = "Cart Service ECR repository URL"
  value       = module.ecr.cart_service_repository_url
}

output "product_service_repository_url" {
  description = "Product Service ECR repository URL"
  value       = module.ecr.product_service_repository_url
}
