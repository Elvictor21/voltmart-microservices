resource "aws_secretsmanager_secret" "cart_mongodb_uri" {
  name        = "voltmart/dev/cart/mongodb-uri"
  description = "MongoDB connection URI for the VoltMart Cart Service"

  tags = {
    Project     = "VoltMart"
    Environment = "dev"
    Service     = "cart-service"
  }
}
