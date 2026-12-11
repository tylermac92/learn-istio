# Mission: Istio

## Why
My team is adopting Istio, and I'll be both the **platform owner** (install, upgrade and run the mesh) and **on-call / SRE** (debug traffic when it breaks). I need to run it confidently in production and fix it under pressure.

## Success looks like
- I can make, and defend, the **sidecar vs ambient** data-plane decision for our team.
- I can install and upgrade Istio on a cluster and explain every component that's running.
- I can enforce **mTLS** and write AuthorizationPolicies, and prove they're working.
- I can do a **canary release** with traffic shifting, retries and timeouts.
- I can expose services through an **ingress gateway**.
- I can use **observability** (metrics, Kiali, tracing) and `istioctl` to find the cause of a broken request.

## Constraints
- A few hours a week, no hard deadline.
- Practice on a local **kind** cluster.
- Some Kubernetes experience: knows Pods, Deployments and Services, and looks a lot up.

## Out of scope (for now)
- Multi-cluster / multi-network meshes, VM workloads.
- Contributing to Istio itself.
- Comparing Istio against Linkerd or Cilium (the team has already chosen Istio).
