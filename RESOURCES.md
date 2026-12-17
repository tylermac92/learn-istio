# Istio Resources

Current Istio release when this was written: **1.32.1** (2 Dec 2026). Supported on Kubernetes 1.33–1.37.

## Knowledge

- [Istio docs: Sidecar or ambient?](https://istio.io/latest/docs/overview/dataplane-modes/)
  The official comparison of the two data-plane modes: feature gaps, latency and resource numbers. Use for: the mode decision.
- [Istio docs: Architecture](https://istio.io/latest/docs/ops/deployment/architecture/)
  Control plane vs data plane, and what istiod and Envoy do. Use for: the overall mental model.
- [Istio docs: Ambient mode overview](https://istio.io/latest/docs/ambient/overview/) and [ambient data plane](https://istio.io/latest/docs/ambient/architecture/data-plane/)
  ztunnel, waypoints and HBONE. Use for: anything about how ambient works.
- [Istio docs: Installing the sidecar](https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/)
  How the injection webhook works and when injection happens. Use for: sidecar lifecycle and restart questions.
- [Istio docs: Add workloads to ambient](https://istio.io/latest/docs/ambient/usage/add-workloads/)
  Ambient labels, and the rules for mixing them with sidecar labels. Use for: onboarding namespaces.
- [Istio docs: Configuration profiles](https://istio.io/latest/docs/setup/additional-setup/config-profiles/)
  What each install profile (default, demo, minimal, ambient…) deploys. Use for: install decisions.
- [Istio docs: Getting started (ambient)](https://istio.io/latest/docs/ambient/getting-started/) and [kind setup](https://istio.io/latest/docs/setup/platform-setup/kind/)
  The canonical install path for a local lab.
- [Istio docs: Security concepts](https://istio.io/latest/docs/concepts/security/)
  Identity, mutual TLS, and how peer authentication scope and precedence work. Use for: the "why" behind any security policy.
- [Istio docs: PeerAuthentication reference](https://istio.io/latest/docs/reference/config/security/peer_authentication/)
  Every field and mode. Use for: writing or reviewing mTLS policies.
- [Istio docs: Authentication policy task](https://istio.io/latest/docs/tasks/security/authentication/authn-policy/) and [Mutual TLS migration](https://istio.io/latest/docs/tasks/security/authentication/mtls-migration/)
  Hands-on STRICT and PERMISSIVE behaviour (the X-Forwarded-Client-Cert proof), and the safe order for going STRICT. Use for: the production rollout runbook.
- [Istio docs: Ambient L4 policy](https://istio.io/latest/docs/ambient/usage/l4-policy/) and [Verify mTLS in ambient](https://istio.io/latest/docs/ambient/usage/verify-mtls-enabled/)
  What ztunnel enforces (no DISABLE), plus ztunnel logs and metrics for proof. Use for: ambient security questions.
- [Istio docs: AuthorizationPolicy reference](https://istio.io/latest/docs/reference/config/security/authorization-policy/)
  Every field, the decision order, and principal formats. Use for: writing and reviewing authz policies.
- [Istio docs: HTTP authorization task](https://istio.io/latest/docs/tasks/security/authorization/authz-http/) and [TCP authorization task](https://istio.io/latest/docs/tasks/security/authorization/authz-tcp/)
  Hands-on allow-nothing, then incremental ALLOW. Use for: a default-deny rollout pattern.
- [Istio docs: Security problems](https://istio.io/latest/docs/ops/common-problems/security-issues/)
  Authz troubleshooting: `istioctl x authz check` and RBAC debug logs. Use for: on-call.
- [Istio docs: Configure waypoint proxies](https://istio.io/latest/docs/ambient/usage/waypoint/) and [Use Layer 7 features](https://istio.io/latest/docs/ambient/usage/l7-features/)
  Deploying and enrolling waypoints, `waypoint-for`, `targetRefs` attachment, and the cases where traffic bypasses a waypoint. Use for: every ambient L7 feature (policy, traffic shifting).
- [Istio docs: Ambient getting started, enforce authorization policies](https://istio.io/latest/docs/ambient/getting-started/enforce-auth-policies/)
  The two-layer pattern: an L7 policy on the waypoint, plus an L4 policy that allows the waypoint's identity. Use for: a worked example on Bookinfo.
- [Istio docs: Traffic shifting](https://istio.io/latest/docs/tasks/traffic-management/traffic-shifting/)
  Weighted routing with both the Gateway API (HTTPRoute with a Service `parentRef`) and VirtualService. Use for: canary rollouts.
- [Istio docs: Gateway API](https://istio.io/latest/docs/tasks/traffic-management/ingress/gateway-api/)
  Ingress with Gateway API, plus its "mesh traffic" section on pointing a `parentRef` at a Service. Use for: ingress, and choosing between the Gateway API and the classic API.
- [Gateway API docs](https://gateway-api.sigs.k8s.io/)
  The upstream spec: `allowedRoutes`, cross-namespace `parentRefs`, and the route status conditions (Accepted, ResolvedRefs) that Istio's docs don't explain. Use for: route debugging and shared-gateway governance.
- [Istio docs: Istio Standard Metrics](https://istio.io/latest/docs/reference/config/metrics/)
  Every metric and label (`reporter`, `connection_security_policy`, `destination_version`, ...). Use for: writing alerts and dashboards.
- [Istio docs: Troubleshoot ztunnel](https://istio.io/latest/docs/ambient/usage/troubleshoot-ztunnel/)
  ztunnel logs, `ztunnel-config` commands, and which metrics ztunnel emits (TCP only). Use for: ambient on-call.
- [Istio docs: Canary upgrades](https://istio.io/latest/docs/setup/upgrade/canary/) and [Upgrade with Helm (ambient)](https://istio.io/latest/docs/ambient/upgrade/helm/)
  Revisions and tags for sidecar meshes; the ambient order (CRDs, istiod, cni, ztunnel, tags), with ztunnel's per-node disruption. Use for: the upgrade runbook.
- [Istio docs: Supported releases](https://istio.io/latest/docs/releases/supported-releases/)
  Support windows, Kubernetes compatibility, and the control-plane/data-plane skew rule. Use for: the upgrade calendar.
- [Istio docs: Debugging Envoy and istiod](https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/)
  `istioctl proxy-status` and `proxy-config`. Use for: on-call debugging.
- [Istio news / release notes](https://istio.io/latest/news/)
  Release notes and security bulletins. Use for: upgrade planning, CVE checks.

## Wisdom (Communities)

- [Istio community page](https://istio.io/community/)
  The official entry point to Slack and GitHub discussions. User Q&A has moved from discuss.istio.io (now read-only) to [GitHub](https://discuss.istio.io/t/istio-discussions-are-moving-to-github/17855) and Slack. Use for: production war stories, "is this a bug?".

## Migration (Lesson 9)
- [Istio docs: Migrate from Sidecar to Ambient](https://istio.io/latest/docs/ambient/migrate/)
  The most precise list of what ambient can't do yet (hard blockers, limitations), plus the resource mapping table. Use for: the decision and the migration plan.
- [Istio docs: Enable ambient mode](https://istio.io/latest/docs/ambient/migrate/enable-ambient-mode/)
  The per-namespace order, the rollback table, and what changes in metrics after migration. Use for: the runbook.

## Gaps
- No vetted long-form book or course yet. Look for an up-to-date (ambient-era) book or the Istio Certified Associate syllabus.
- Upgrades are now covered by the canary and ambient Helm upgrade pages; a production-scale ops guide (capacity, SLOs) is still missing.
