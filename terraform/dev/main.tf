# -------------------------
# DATA
# -------------------------

data "aws_availability_zones" "available" {}

data "aws_ami" "amazon_linux" {
  most_recent = true

  owners = ["amazon"]

  filter {
    name   = "name"
    values = ["al2023-ami-*-x86_64"]
  }
}

# -------------------------
# VPC
# -------------------------

resource "aws_vpc" "truckplan" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name = "truckplan-dev-vpc"
  }
}

resource "aws_internet_gateway" "igw" {
  vpc_id = aws_vpc.truckplan.id

  tags = {
    Name = "truckplan-dev-igw"
  }
}

# -------------------------
# SUBNETS
# -------------------------

resource "aws_subnet" "public" {
  vpc_id                  = aws_vpc.truckplan.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = data.aws_availability_zones.available.names[0]
  map_public_ip_on_launch = true

  tags = {
    Name = "truckplan-public-subnet"
  }
}

resource "aws_subnet" "private_app" {
  vpc_id            = aws_vpc.truckplan.id
  cidr_block        = "10.0.2.0/24"
  availability_zone = data.aws_availability_zones.available.names[0]

  tags = {
    Name = "truckplan-private-app"
  }
}

resource "aws_subnet" "private_db" {
  vpc_id            = aws_vpc.truckplan.id
  cidr_block        = "10.0.3.0/24"
  availability_zone = data.aws_availability_zones.available.names[1]

  tags = {
    Name = "truckplan-private-db"
  }
}

# -------------------------
# NAT GATEWAY
# -------------------------

resource "aws_eip" "nat" {
  domain = "vpc"
}

resource "aws_nat_gateway" "nat" {
  allocation_id = aws_eip.nat.id
  subnet_id     = aws_subnet.public.id

  depends_on = [
    aws_internet_gateway.igw
  ]

  tags = {
    Name = "truckplan-dev-nat"
  }
}

# -------------------------
# ROUTE TABLES
# -------------------------

resource "aws_route_table" "public" {
  vpc_id = aws_vpc.truckplan.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.igw.id
  }
}

resource "aws_route_table" "private" {
  vpc_id = aws_vpc.truckplan.id

  route {
    cidr_block     = "0.0.0.0/0"
    nat_gateway_id = aws_nat_gateway.nat.id
  }
}

resource "aws_route_table_association" "public" {
  subnet_id      = aws_subnet.public.id
  route_table_id = aws_route_table.public.id
}

resource "aws_route_table_association" "app" {
  subnet_id      = aws_subnet.private_app.id
  route_table_id = aws_route_table.private.id
}

resource "aws_route_table_association" "db" {
  subnet_id      = aws_subnet.private_db.id
  route_table_id = aws_route_table.private.id
}

# -------------------------
# SECURITY GROUPS
# -------------------------

resource "aws_security_group" "jenkins" {
  name        = "truckplan-jenkins-sg"
  description = "Jenkins and SonarQube"
  vpc_id      = aws_vpc.truckplan.id

  ingress {
    description = "SSH"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "Jenkins"
    from_port   = 8080
    to_port     = 8080
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "SonarQube"
    from_port   = 9000
    to_port     = 9000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "truckplan-jenkins-sg"
  }
}

resource "aws_security_group" "app" {
  name        = "truckplan-app-sg"
  description = "TruckPlan App Server"
  vpc_id      = aws_vpc.truckplan.id

  ingress {
    description     = "SSH From Jenkins"
    from_port       = 22
    to_port         = 22
    protocol        = "tcp"
    security_groups = [aws_security_group.jenkins.id]
  }

  ingress {
    description     = "Tomcat From Jenkins"
    from_port       = 8080
    to_port         = 8080
    protocol        = "tcp"
    security_groups = [aws_security_group.jenkins.id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "truckplan-app-sg"
  }
}

resource "aws_security_group" "rds" {
  name        = "truckplan-rds-sg"
  description = "TruckPlan MySQL"
  vpc_id      = aws_vpc.truckplan.id

  ingress {
    from_port       = 3306
    to_port         = 3306
    protocol        = "tcp"
    security_groups = [aws_security_group.app.id]
  }

  tags = {
    Name = "truckplan-rds-sg"
  }
}

# -------------------------
# EC2 INSTANCES
# -------------------------

resource "aws_instance" "jenkins" {
  ami                    = data.aws_ami.amazon_linux.id
  instance_type          = var.jenkins_instance_type
  subnet_id              = aws_subnet.public.id
  vpc_security_group_ids = [aws_security_group.jenkins.id]
  key_name               = var.key_name

  root_block_device {
    volume_size = 30
    volume_type = "gp3"
  }

  tags = {
    Name = "truckplan-dev-jenkins"
  }
}

resource "aws_instance" "app" {
  ami                    = data.aws_ami.amazon_linux.id
  instance_type          = var.app_instance_type
  subnet_id              = aws_subnet.private_app.id
  vpc_security_group_ids = [aws_security_group.app.id]
  key_name               = var.key_name

  root_block_device {
    volume_size = 20
    volume_type = "gp3"
  }

  tags = {
    Name = "truckplan-dev-app"
  }
}

# -------------------------
# RDS
# -------------------------

resource "aws_db_subnet_group" "truckplan" {
  name = "truckplan-db-subnet-group"

  subnet_ids = [
    aws_subnet.private_app.id,
    aws_subnet.private_db.id
  ]
}

resource "aws_db_instance" "mysql" {
  identifier = "truckplan-dev-db"

  engine         = "mysql"
  engine_version = "8.4"

  instance_class = "db.t3.micro"

  allocated_storage = 20
  storage_type      = "gp3"

  db_name  = "truckplan"
  username = var.db_username
  password = var.db_password

  publicly_accessible = false

  skip_final_snapshot = true

  vpc_security_group_ids = [
    aws_security_group.rds.id
  ]

  db_subnet_group_name = aws_db_subnet_group.truckplan.name

  tags = {
    Name = "truckplan-dev-db"
  }
}