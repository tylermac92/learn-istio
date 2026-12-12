# Sidecar vs ambient: how a workload joins the mesh

The learner can explain why sidecar mode needs a pod restart to join (the injection webhook adds a container at pod creation, and a running pod can't gain one) while ambient mode doesn't (the node's ztunnel picks up the traffic, so a namespace label is enough). They also carried this through to the rollout cost: 200 services means 200 restarts with sidecars and just namespace labels with ambient.

**Evidence**: Finished the Lesson 1 lab on kind (Istio 1.32.1, ambient profile, one namespace in each mode) and wrote a correct explain-back without prompting.

**Implications**: Don't re-teach the control plane vs data plane split or join mechanics. They also reasoned, unprompted, that after an istiod upgrade sidecars keep running the old proxy until restarted (so `proxy-status` shows mixed versions). Not yet covered: waypoints and L7 in ambient, HBONE in any depth, and upgrade procedure (revisions, canary upgrades). Their kind cluster `istio-testing` is ready for Lesson 2 (mTLS).
