variable "image_tag" {
  description = "Docker image tag for the VoltMart ECS task definitions"
  type        = string
}
variable "deploy_services" {
  description = "Controls whether VoltMart ECS services are deployed"
  type        = bool
  default     = false
}
