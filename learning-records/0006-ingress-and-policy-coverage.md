# Ingress: the gateway's identity, and whether ambient-mode policy covers internet traffic

The learner understands that internet traffic arrives with the ingress gateway's identity. In sidecar mode, the destination's sidecar sees every inbound request, so a "only orders may call payments" policy blocks internet traffic with a 403. In ambient mode, the ingress gateway skips the waypoint by default, so a policy attached to the waypoint with `targetRefs` never sees internet traffic, and the traffic gets through unless ztunnel enforces an L4 policy.

**Evidence**: Finished the Lesson 6 lab (404 before the namespace was allowed, then the 403/200 sequence) and explained it back correctly for both modes, in their own words. For the platform standard they proposed:
- `istio.io/ingress-use-waypoint` on namespaces or Services enrolled in a waypoint;
- a default-deny baseline with L4 ALLOW rules that include the waypoint's identity, so traffic that skips the waypoint fails closed;
- STRICT mTLS everywhere.

**Implications**: One precision point. STRICT is good hygiene, but it doesn't address this particular gap: the ingress gateway is in the mesh and already uses mTLS. STRICT closes the plaintext bypass from Lesson 4. What fails closed here is the waypoint-only L4 policy. Combined with a missing `ingress-use-waypoint` label, it denies internet traffic rather than letting it through. The route status reason text is still unconfirmed. Ready for observability (Lesson 7). The gateway `edge`, the routes, and helloworld in side and amb are still deployed.
