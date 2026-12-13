# Notes

- Learner is the **platform owner + on-call**. Weight lessons toward operating and debugging, not just using features.
- Team hasn't picked **sidecar vs ambient**. Teach both side by side and help them make the call. Labs install the `ambient` profile, which also ships the sidecar injector (checked with `istioctl manifest generate --set profile=ambient` on 1.32.1), so both modes run in one cluster.
- Lab cluster: kind, named `istio-testing`. Keep it between lessons.
- Pin `ISTIO_VERSION=1.32.1` in download commands; the "latest" lookup failed once while I was testing.
- Lab commands come from the istio.io docs. The cloud teaching sandbox can't run kind (cgroup v1 + oom_score_adj permission denied). The learner finished the Lesson 1 lab on their own machine and reported no problems.
- Sessions: a few hours a week, so a lesson can include a ~20-minute hands-on lab.
- **Lab gotcha (resolved):** the learner is on **WSL2**. Its old 5.15 kernel lacked `xt_connmark`, so istio-cni failed to set up ambient redirection ("Extension CONNMARK revision 0 not supported") and new ambient pods stuck in ContainerCreating. Switching to `values.global.nativeNftables=true` didn't help (unclear why: possibly the CNI pod hadn't rolled). Fixed with `wsl --update` (kernel 6.18.58.1), after which `modprobe xt_connmark` works. Lesson 1 now has a kernel-check step. Lesson 1's ambient httpbin was probably never really redirected (no redirection annotation).
- **Explain-back design:** don't put the model answer in the lesson. In Lesson 2 the learner pasted the revealed answer word for word. Ask the question in the lesson, have them answer in chat, and give feedback there. A fresh transfer question (an on-call scenario) works well and gets their real reasoning.
- Learner likes and is good at on-call scenario questions. They bring in knowledge from outside the lessons (DestinationRule, `istioctl x describe`, `istio.io/rev`), so they've probably read more widely than the lessons.
- **ztunnel denial log (seen by learner on 1.32.1):** the destination ztunnel logs `direction="inbound" … error="connection closed due to policy rejection: allow policies exist, but none allowed"`; the source ztunnel logs `direction="outbound" … error="http status: 401 Unauthorized"`. Both are now in Lesson 3 and reference/authorization.html.
