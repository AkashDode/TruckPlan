variable "aws_region" {
  description = "AWS Region"
  type        = string
  default     = "us-east-1"
}

variable "key_name" {
  description = "Existing EC2 Key Pair Name"
  type        = string
}


variable "db_username" {
  description = "RDS MySQL Username"
  type        = string
  default     = "dbadmin"
}

variable "db_password" {
  description = "RDS MySQL Password"
  type        = string
  sensitive   = true
}

variable "jenkins_instance_type" {
  description = "Jenkins EC2 Instance Type"
  type        = string
  default     = "c7i-flex.large"
}

variable "app_instance_type" {
  description = "Application EC2 Instance Type"
  type        = string
  default     = "c7i-flex.large"
}