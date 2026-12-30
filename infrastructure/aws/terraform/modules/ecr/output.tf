output "frontend_repository_url" {
  description = "ECR repository URL for VoltMart frontend"
  value       = aws_ecr_repository.frontend.repository_url
}

output "api_gateway_repository_url" {
  description = "ECR repository URL for VoltMart API Gateway"
  value       = aws_ecr_repository.api_gateway.repository_url
}

output "cart_service_repository_url" {
  description = "ECR repository URL for VoltMart Cart Service"
  value       = aws_ecr_repository.cart_service.repository_url
}

output "product_service_repository_url" {
  description = "ECR repository URL for VoltMart Product Service"
  value       = aws_ecr_repository.product_service.repository_url
}
