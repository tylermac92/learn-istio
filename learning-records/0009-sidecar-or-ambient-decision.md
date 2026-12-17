# The sidecar-or-ambient decision

The learner wrote a defensible decision record: **mixed, with ambient as the default**.
- **Ambient:** stateless HTTP/gRPC services and Jobs/CronJobs.
- **Sidecar:** anything needing VMs, SPIRE, EnvoyFilter or a mesh spanning clusters, plus heavy stateful systems at first.

Each reason is tied to lab evidence:
- **Memory:** sidecar cost grows with pods; ambient cost grows with nodes plus waypoints.
- **The ambient policy traps from Lessons 3, 4 and 6**, turned into platform defaults: `targetRefs`-only L7 policy, `ingress-use-waypoint`, and a baseline L4 default-deny that includes the waypoint.
- **Upgrades from Lesson 8:** restarting workloads vs node-level ztunnel changes.

They checked each documented blocker against their real environment, with commands to verify. They named the biggest risk (L7 policy failing open unnoticed). Their containment: admission control that rejects `selector` L7 policies in ambient namespaces, plus a CI test that sends a request which should be denied. Their reversal plan is per namespace. They saw that policies, not labels, are the costly part of a reversal.

**Evidence**: Ran the Lesson 9 lab. Step 6 gave `amb: 403`, `side: 200`, confirming that sidecar callers bypass waypoints. They wrote the decision record in their own words for their team. It went beyond the lessons: Kyverno/Gatekeeper admission, per-service deny tests in CI, policies one-per-file in Git to make a reversal mechanical, and choosing workloads by blast radius.

**Implications**:
1. Their mixed recommendation doesn't yet address the gap they just measured. Sidecar workloads (their Kafka/Flink tier) calling waypoint-enrolled ambient services skip L7 policy. The L4 "waypoint-only" baseline closes the hole, but then refuses those sidecar callers entirely. The CI deny test must run from a sidecar caller too.
2. Keeping hard-to-restart stateful systems on sidecar has a cost. Every sidecar upgrade restarts them, and the data plane can't fall behind the supported versions. Ambient's ztunnel blip may be the gentler option for exactly those workloads. Worth arguing both ways.
3. Wording: the docs say EnvoyFilter on waypoints is "not supported" (not "limited"). PeerAuthentication DISABLE is a hard blocker, because "Ambient always enforces mTLS" and DISABLE is ignored.
4. Memory figures, reported later: idle kind gave about 37 MB per sidecar, 6 MB for ztunnel, 32 MB for the waypoint and 34 MB for the gateway. Next step: measure requests as well as working set. The defaults (sidecar 128Mi, ztunnel 512Mi, waypoint 128Mi) put break-even at about 4 meshed pods per node.
