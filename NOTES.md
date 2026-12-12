# Notes

- Learner is the **platform owner + on-call**. Weight lessons toward operating and debugging, not just using features.
- Team hasn't picked **sidecar vs ambient**. Teach both side by side and help them make the call. Labs install the `ambient` profile, which also ships the sidecar injector (checked with `istioctl manifest generate --set profile=ambient` on 1.32.1), so both modes run in one cluster.
- Lab cluster: kind, named `istio-testing`. Keep it between lessons.
- Pin `ISTIO_VERSION=1.32.1` in download commands; the "latest" lookup failed once while I was testing.
- Lab commands come from the istio.io docs. The cloud teaching sandbox can't run kind (cgroup v1 + oom_score_adj permission denied). The learner finished the Lesson 1 lab on their own machine and reported no problems.
- Sessions: a few hours a week, so a lesson can include a ~20-minute hands-on lab.
- **Lab gotcha (Lesson 2):** on the learner's kind cluster, new ambient pods fail sandbox creation: istio-cni's `iptables-nft-restore` errors with "Extension CONNMARK revision 0 not supported, missing kernel module?". kind nodes share the host kernel, so the host is missing `xt_connmark` (listed under iptables-backend modules in https://istio.io/latest/docs/ops/deployment/platform-requirements/). Fixes: `modprobe xt_connmark` on a Linux host, or reinstall with `--set values.global.nativeNftables=true` (checked: it's a valid 1.32.1 value and sets NATIVE_NFTABLES on istio-cni). Waiting to hear which one the learner used; then add a prerequisite note to future labs.
