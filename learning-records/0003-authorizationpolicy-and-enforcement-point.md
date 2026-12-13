# AuthorizationPolicy: the denial shows who enforced it, and ztunnel's L7 trap

The learner understands that the enforcing proxy shapes the failure. In sidecar mode, Envoy enforces at L7 and returns HTTP 403 `RBAC: access denied`. In ambient mode with no waypoint, ztunnel enforces at L4 and closes the connection, which the client sees as a reset. They can also explain the ambient L7 trap. ztunnel can't read HTTP attributes such as `methods`, so it skips that rule. An ALLOW policy whose only rule is skipped matches nothing, and because an ALLOW policy is present, everything is denied, including the intended caller. In sidecar mode, Envoy reads the method, so GETs from the allowed caller still pass.

**Evidence**: Finished the Lesson 3 lab. Wrote the explain-back in their own words (the lesson didn't include a model answer). It was correct on both questions: why the denials differ, and why `methods: ["GET"]` locks out the allowed caller only in amb.

**Implications**: Small imprecision: they spoke of "the existing ALLOW policy" as if there were two, but step 6 edited the single policy. The result they gave was still right. They haven't yet been tested on the mirror case: a DENY policy with only L7 fields blocks nothing in ztunnel, so it fails open. The transfer question asked in chat covers it. Ready for waypoints (Lesson 4), which give ambient its L7 policy back.
