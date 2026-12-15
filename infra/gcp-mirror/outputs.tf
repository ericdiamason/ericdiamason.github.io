output "service_url" {
  description = "Public run.app address of the mirror."
  value       = google_cloud_run_v2_service.site.uri
}

output "image_repository" {
  description = "Where build.sh pushes images."
  value       = "${var.region}-docker.pkg.dev/${var.project_id}/${google_artifact_registry_repository.site.repository_id}"
}
