# Waypoints: opting ambient into L7, and the identity hop

The learner understands how ambient mode gets L7 policy: deploy a waypoint (`istioctl waypoint apply --enroll-namespace`) and attach the policy with `targetRefs` instead of `selector`, so the waypoint's Envoy enforces it. They also understand what breaks: after the hop, the destination ztunnel sees the waypoint's service account as the caller, so an existing L4 ALLOW policy on client principals or namespaces starts denying. Their two fixes: add the waypoint's identity to the L4 policy, or move those checks onto the waypoint.

**Evidence**: Finished the Lesson 4 lab and explained it back in their own words, correctly, without a model answer on the page. They also reported the two results the docs don't cover: the outside plaintext client got 200 (it bypassed the waypoint under PERMISSIVE), and curl got 503 when ztunnel rejected the waypoint. Their ztunnel log shows `src.identity=…/sa/waypoint`.

**Implications**: Small imprecision: they said the L4 denial shows up as "connection resets". The client actually sees a 503, because the waypoint turns the reset into an HTTP error. Only the waypoint's own connection is reset. Worth reinforcing: under PERMISSIVE, a waypoint's L7 policy only covers callers in the mesh. Ready for traffic shifting (Lesson 5), where ambient routing also needs the waypoint.
