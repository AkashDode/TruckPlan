output "jenkins_instance_id" {
  value = aws_instance.jenkins.id
}

output "jenkins_public_ip" {
  value = aws_instance.jenkins.public_ip
}

output "jenkins_private_ip" {
  value = aws_instance.jenkins.private_ip
}

output "app_instance_id" {
  value = aws_instance.app.id
}

output "app_private_ip" {
  value = aws_instance.app.private_ip
}

output "vpc_id" {
  value = aws_vpc.truckplan.id
}

output "public_subnet_id" {
  value = aws_subnet.public.id
}

output "private_app_subnet_id" {
  value = aws_subnet.private_app.id
}

output "private_db_subnet_id" {
  value = aws_subnet.private_db.id
}

output "rds_endpoint" {
  value = aws_db_instance.mysql.endpoint
}

output "rds_database_name" {
  value = aws_db_instance.mysql.db_name
}

output "rds_username" {
  value     = aws_db_instance.mysql.username
  sensitive = true
}