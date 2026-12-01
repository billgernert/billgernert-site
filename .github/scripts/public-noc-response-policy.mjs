/** The optional Grafana discovery request must be denied, including during rendering. */
export function isExpectedPublicNocDenial(url, method, status) {
  return status === 403 && method === "GET" &&
    url.origin === "https://status.billgernert.com" &&
    url.pathname === "/apis/dashboard.grafana.app/" && url.search === "";
}

/** Retirement is complete only when the edge rejects without redirecting or caching. */
export function isRetiredPublicResponse(response) {
  return response.status === 410 && response.headers.get("cache-control") === "no-store";
}
