# Notes

- Learner is the **platform owner + on-call**. Weight lessons toward operating and debugging, not just using features.
- Team hasn't picked **sidecar vs ambient**. Teach both side by side and help them make the call. Labs install the `ambient` profile, which also ships the sidecar injector (checked with `istioctl manifest generate --set profile=ambient` on 1.32.1), so both modes run in one cluster.
- Lab cluster: kind, named `istio-testing`. Keep it between lessons.
- Pin `ISTIO_VERSION=1.32.1` in download commands; the "latest" lookup failed once while I was testing.
- Lab commands come from the istio.io docs. The cloud teaching sandbox can't run kind (cgroup v1 + oom_score_adj permission denied), so labs are **not run end-to-end by the teacher**. Ask the learner to report surprises.
- Sessions: a few hours a week, so a lesson can include a ~20-minute hands-on lab.
