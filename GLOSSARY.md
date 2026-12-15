# Istio Glossary

The canonical terms for this workspace. A term is added only once the learner has used it correctly.

## Architecture

**Control plane**:
The part of the mesh that configures the proxies. In Istio it is a single binary, **istiod**.

**istiod**:
Istio's control plane: service discovery, configuration and certificate management for every proxy.
_Avoid_: Pilot, Citadel (older, separate components merged into istiod)

**Data plane**:
The proxies that sit in the path of service-to-service traffic.

## Data-plane modes

**Sidecar mode**:
A data-plane mode in which an Envoy proxy container (`istio-proxy`) is injected into each pod when the pod is created.
_Avoid_: "classic mode"

**Ambient mode**:
A data-plane mode with no proxy in the pod: a per-node **ztunnel** handles L4, and an optional waypoint handles L7.
_Avoid_: "sidecar-less" (it's a description, not the name)

**ztunnel**:
The per-node L4 proxy (a DaemonSet) that carries traffic for ambient-mode pods.

**Sidecar injection**:
A mutating admission webhook adding the `istio-proxy` container to a pod spec at creation time. It's triggered by the `istio-injection=enabled` namespace label.

## Security

**SPIFFE identity**:
A workload's identity in the mesh, `spiffe://<trust-domain>/ns/<namespace>/sa/<serviceaccount>`, carried in the certificate istiod issues to it.
_Avoid_: "service name" (identity follows the service account, not the Service)

**PeerAuthentication**:
The Istio policy that sets which incoming connections a workload accepts: mTLS only, or mTLS and plaintext.

**PERMISSIVE**:
The default PeerAuthentication mode: a workload accepts both mTLS and plaintext.

**STRICT**:
A PeerAuthentication mode in which a workload accepts only mTLS. Plaintext clients get a connection reset.

**HBONE**:
The HTTP CONNECT–based mTLS tunnel that ztunnels use to carry ambient-mode traffic.

## Authorization

**AuthorizationPolicy**:
The Istio policy that decides which callers may reach a workload, by identity (principal), namespace, IP or port, and at L7 by method or path. Actions are evaluated CUSTOM, then DENY, then ALLOW. Once any ALLOW policy applies to a workload, everything it doesn't match is denied.
_Avoid_: "RBAC policy" (an older name; "RBAC" survives only in Envoy's 403 message)

**Fail closed**:
When a policy can't be evaluated or doesn't match, the request is denied. Example: an ALLOW policy whose L7 rule ztunnel skips. Its opposite, **fail open**, lets the request through, for example a DENY policy that a plaintext caller doesn't match.

**Waypoint**:
An optional Envoy proxy, deployed as its own Deployment (a Gateway API `Gateway` with class `istio-waypoint`), that gives ambient-mode traffic L7 features. Traffic uses it once the namespace or Service carries `istio.io/use-waypoint`. Policies reach it through `targetRefs`. It forwards with its own identity, not the caller's.
_Avoid_: "ambient sidecar" (it's not in the pod)

## Ingress

**Ingress gateway**:
A standalone Envoy at the edge of the mesh that brings outside traffic in. With the Gateway API it's a `Gateway` with `gatewayClassName: istio`, and Istio auto-deploys it as `<name>-istio`. It calls backends with its own mesh identity, not the end user's.
_Avoid_: "ingress controller" (the generic Kubernetes term; here it's Istio's Envoy)

## Upgrades

**Revision**:
A named install of the control plane (e.g. `istiod-1-32-1`, revision `1-32-1`, with no dots), so two versions can run side by side during a canary upgrade. A workload gets the proxy version of whichever revision injected it, and keeps it until it restarts.

**Revision tag**:
A movable alias for a revision (e.g. `prod` → `1-32-1`). Namespaces point at the tag with `istio.io/rev=<tag>`, so an upgrade or rollback is one `istioctl tag set … --overwrite` plus restarts. The `default` tag also serves namespaces labeled `istio-injection=enabled` and does cluster-wide config validation.
_Avoid_: "version label" (the tag names a revision, not a version)
