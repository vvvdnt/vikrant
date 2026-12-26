terraform {
  required_version = ">= 1.6.0"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5"
    }
  }
}

# Reads CLOUDFLARE_API_TOKEN automatically from your environment
provider "cloudflare" {}

variable "cloudflare_account_id" {
  description = "Cloudflare Account ID"
  type        = string
}

variable "d1_database_name" {
  description = "Name of the D1 database"
  type        = string
  default     = "vikrant-db"
}

resource "cloudflare_d1_database" "vikrant_db" {
  account_id            = var.cloudflare_account_id
  name                  = var.d1_database_name
  primary_location_hint = "apac"
}

output "d1_database_id" {
  description = "Paste this UUID into wrangler.jsonc"
  value       = cloudflare_d1_database.vikrant_db.id
}

output "d1_database_name" {
  value = cloudflare_d1_database.vikrant_db.name
}