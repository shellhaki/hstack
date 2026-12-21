---
name: hstack-infra
description: "Infrastructure and rollout. Use for /hstack-infra or Docker, Kubernetes, Terraform, container image, infrastructure, deploy, readiness, IaC."
metadata:
  version: "1.0.0"
---

# Infrastructure and rollout

Identify target account, region, environment and current state. Review the proposed diff for replacement, deletion, exposure, privilege and cost. Protect plans and state as sensitive. Keep secrets out of image layers. Validate syntax and render configuration without applying it.

Build a minimal runtime image with pinned inputs, a non-root user where possible and explicit signals. Distinguish startup, readiness for traffic and liveness. A shared dependency outage should not restart every replica. Drain connections and jobs on termination within a tested grace period.

Rehearse old and new versions together in isolation. Check resource limits, unavailable capacity, failed readiness, rollback and data compatibility. Report any untested environment assumptions.

## References

- <https://docs.docker.com/build/building/best-practices/>
- <https://kubernetes.io/docs/tasks/run-application/update-deployment-rolling/>
- <https://developer.hashicorp.com/terraform/language/manage-sensitive-data>
