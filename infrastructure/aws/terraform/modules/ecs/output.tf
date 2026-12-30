output "ecs_cluster_arn" {
  description = "ARN of the VoltMart ECS cluster"
  value       = aws_ecs_cluster.voltmart_cluster.arn
}
