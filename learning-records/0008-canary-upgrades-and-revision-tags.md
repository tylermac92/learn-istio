# Canary upgrades with revision tags, and the ambient upgrade order

The learner can write a sidecar-mode canary upgrade runbook:
1. Precheck with the new istioctl and `analyze -A`.
2. Install the new version as a revision, using the same install config.
3. Move a tag and restart the workloads.
4. Verify with `proxy-status` and with metrics (5xx and latency).
5. Soak, then uninstall the old revision.

Rollback is "move the tag back, restart". For ambient they gave the Helm order: base, then istiod (canary), then istio-cni, then ztunnel, then waypoints, which follow their Gateway's `istio.io/rev`. They know ztunnel is upgraded in place and disrupts every pod on its node. They plan it like node maintenance (node by node, drain, or swap pools), and they treat a ztunnel rollback as just as disruptive.

**Evidence**: Ran the Lesson 8 lab: 1.31.5 → 1.32.1 canary in `upgrade-lab`, including the rollback drill. Their status loop printed only 200s throughout. They wrote the explain-back runbook in their own words. It added things the lesson didn't teach: `analyze -A`, reusing the IstioOperator file, checking for STALE in proxy-status, using Lesson 7's metrics as the verify gate, `helm rollback ztunnel`, and the CNI/ztunnel skew check.

**Implications**:
1. They moved the `default` tag rather than a named one. That fits `istio-testing`, where `side` uses `istio-injection=enabled`. But moving `default` also moves cluster-wide validation, and it's the widest tag to move.
2. "One namespace at a time" controls only the restarts you do on purpose. Once the tag moves, every new pod in every namespace on that tag gets the new proxy: evictions, scale-ups, crash restarts. For a real staged rollout, use a second tag (say `canary`) for the early namespaces.
3. Gateways aren't in the runbook. The lab skipped them; the primary source covers them.
4. Rollback by tag works only until the old revision is uninstalled. They implied that order but didn't say it.
