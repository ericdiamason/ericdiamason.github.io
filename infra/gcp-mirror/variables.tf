variable "project_id" {
  description = "Existing Google Cloud project that will host the mirror (billing must be linked)."
  type        = string
}

variable "billing_account" {
  description = "Billing account ID used for the budget alert, in the form 000000-000000-000000."
  type        = string
}

variable "region" {
  description = "Region for Cloud Run and Artifact Registry. us-central1 is a free-tier region."
  type        = string
  default     = "us-central1"
}

variable "service_name" {
  description = "Cloud Run service name."
  type        = string
  default     = "portfolio-mirror"
}

variable "image" {
  description = "Container image to serve. The default is Google's hello sample so the first apply works before you build your own image."
  type        = string
  default     = "us-docker.pkg.dev/cloudrun/container/hello"
}

variable "max_instances" {
  description = "Upper bound on instances. A low cap limits the cost of a traffic spike or abuse."
  type        = number
  default     = 2
}

variable "budget_usd" {
  description = "Monthly budget in USD. Alerts fire at 50, 90 and 100 percent. A budget alerts you; it does not stop spending."
  type        = number
  default     = 5
}
