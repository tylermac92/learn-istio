# Metrics: who reports, what each mode records, and checking readiness for STRICT

The learner can design the pre-STRICT check for a mixed namespace. They look for traffic that isn't mTLS, grouped by caller, using each mode's destination-side report:
- **Sidecar workloads:** the destination sidecar's `istio_requests_total`, plus TCP metrics for non-HTTP ports.
- **Ambient workloads:** ztunnel's `istio_tcp_connections_opened_total`.

They explained why the waypoint's L7 metrics can't show plaintext: the hop from the waypoint to the pod is always mTLS, and plaintext callers skip the waypoint. They chose a window long enough to catch rare callers such as cron jobs.

**Evidence**: Finished the Lesson 7 lab and answered the explain-back in their own words. The query used `!="mutual_tls"`, a `reporter="destination"` filter, and a 7-day window. Their output answered the lesson's open questions: the waypoint reports as `reporter="waypoint"`, and outside→amb is missing from HTTP metrics.

**Implications**: Two gaps, both visible in their own data:
1. They said plaintext shows up as `connection_security_policy="none"`. In their ztunnel output it was `unknown`. Their `!=` filter still catches it, so the query was right but the description wasn't.
2. Their own step 5 output had **no** `reporter="destination"` series for side. Run as-is in sidecar mode, their pre-STRICT query would return nothing and falsely look safe. They need the habit of proving a query can return data, for example by checking that the `mutual_tls` rows exist, before trusting an empty result.

Minor: `increase(...[7d]) > 0` reads more naturally than `rate` over 7 days. The missing side destination reports are still being diagnosed with them.

**Update (debugging the missing destination reports)**: Followed the diagnosis well. They ruled out scraping (`up{namespace="side"}`), checked the sidecar's own stats (`pilot-agent request GET stats/prometheus`), and dropped filters until the series appeared. The cause was a labeling difference. The server sidecar recorded `destination_service_name=helloworld-v1/v2` (per-version Services), while the client recorded `helloworld`. They now have the evidence for preferring `destination_canonical_service` and for proving a query can return data before trusting an empty result. They also met Envoy's `response_flags` (`UH` = no healthy upstream on 50 `503`s).
