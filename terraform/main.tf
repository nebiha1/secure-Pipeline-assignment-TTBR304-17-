resource "aws_security_group" "web" {
  #checkov:skip=CKV2_AWS_5:Lab only, there is no server to attach this group to
  name        = "web-sg"
  description = "Web server security group"

  ingress {
    description = "HTTPS from the internal network only"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/16"]
  }
}