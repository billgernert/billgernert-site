import { isRetiredPublicResponse } from "./public-noc-response-policy.mjs";
// Outside verification of the retired public endpoints. Never follow an origin redirect.
const targets = [
  "https://status.billgernert.com/healthz",
  "https://status.billgernert.com/public-dashboards/8ffc7b1093f14876901d5371b8861ba7",
  "https://status.billgernert.com/api/public/dashboards/8ffc7b1093f14876901d5371b8861ba7",
  "https://topology-feed.billgernert.com/v1/topology",
  "https://topology-feed.billgernert.com/v1/jenkins",
  "https://topology-feed.billgernert.com/v1/publish",
  "https://topology-feed.billgernert.com/v1/jenkins/publish"
];
for (const target of targets) {
  const response = await fetch(target, {redirect: "manual", signal: AbortSignal.timeout(15000)});
  if (!isRetiredPublicResponse(response)) {
    throw new Error(`${target}: expected uncached HTTP 410, got ${response.status}`);
  }
}
console.log("Public monitoring endpoints are retired (HTTP 410).");
