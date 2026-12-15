# Weighted canaries: the routing decision lives in a specific proxy

The learner understands that a weighted HTTPRoute only takes effect where an Envoy reads it. In sidecar mode that's the client's sidecar. In ambient mode it's the destination's waypoint. They know which callers miss the route: in sidecar mode, callers without a sidecar or with a stale config; in ambient mode, callers that skip the waypoint (unenrolled Service, pod-IP or headless calls, plaintext from outside the mesh).

**Evidence**: Finished the Lesson 5 lab, with output that matches the prediction (meshed clients 42/8 and 44/6; outside clients 26/24 in both modes). They explained the rollback-still-hits-v2 scenario back in their own words, for both modes, and went beyond the lesson:
- They found the callers from metrics (`istio_requests_total` by `source_workload` for sidecars, and ztunnel logs or `istio_tcp_connections_opened_total` for ambient).
- They checked sync with `istioctl proxy-status` and read the actual routes on the client or the waypoint with `istioctl proxy-config routes`.
- Unprompted, they raised long-lived TCP connections as a reason routing doesn't take effect.

**Implications**: Small precision point: with a default `waypoint-for: service` waypoint, `istioctl ztunnel-config service` (the WAYPOINT column per Service) is the more direct check than `ztunnel-config workloads`. The metric names they used haven't been checked in a lesson yet, so verify them during observability. Ready for the ingress gateway (Lesson 6). helloworld v1/v2 is still deployed in side and amb.
